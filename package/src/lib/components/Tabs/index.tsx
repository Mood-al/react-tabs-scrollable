/* eslint-disable prettier/prettier */
import React from "react";
import animate from "../../utils/animate";
import { debounce } from "../../utils/debounce";
import {
  detectScrollType,
  getNormalizedScrollLeft,
} from "../../utils/getNormalizedScrollLeft";
import ownerDocument from "../../utils/ownerDocument";
import NavBtn from "../NavBtns";
import LeftArrowIcon from "../NavBtns/LeftNavBtnIcon";
import RightArrowIcon from "../NavBtns/RightNavBtnIcon";
type Mode =
  | "scrollSelectedToCenterFromView"
  | "scrollSelectedToCenter"
  | "scrollSelectedToEnd";

interface TabsProps {
  children: React.ReactNode;
  activeTab: number;
  onTabClick: (e: React.BaseSyntheticEvent, id: number) => void;
  animationDuration?: number;
  navBtnCLickAnimationDuration?: number;
  selectedAnimationDuration?: number;
  isRTL?: boolean;
  didReachEnd?: Function;
  didReachStart?: Function;
  hideNavBtnsOnMobile?: boolean;
  hideNavBtns?: boolean;
  tabsScrollAmount?: number;
  mode?: Mode;
  tabsContainerRef?: React.RefObject<HTMLDivElement> | any;
  tabRef?: React.RefObject<HTMLDivElement> | any;
  leftNavBtnRef?: React.Ref<HTMLButtonElement> | any;
  rightNavBtnRef?: React.Ref<HTMLButtonElement> | any;
  navBtnStyle?: object;
  tabsContainerStyle?: object;
  tabsUpperContainerStyle?: object;
  leftNavBtnClassName?: string;
  rightNavBtnClassName?: string;
  navBtnClassName?: string;
  navBtnContainerClassName?: string;
  tabsUpperContainerClassName?: string;
  tabsContainerClassName?: string;
  showTabsScroll?: boolean;
  navBtnAs?: any;
  getTabsBoundingClientRects?: Function;
  action?: React.Ref<{
    onLeftNavBtnClick: () => void;
    onRightNavBtnClick: () => void;
    goToStart: () => void;
    goToEnd: () => void;
  }>;
  rightBtnIcon?: string | JSX.Element;
  leftBtnIcon?: string | JSX.Element;
}
type conditionalNavBtnsObjType = {
  start?: any;
  end?: any;
};

const nextItem = (list: any, item: any) => {
  if (list === item) {
    return list.firstChild;
  }

  if (item && item.nextElementSibling) {
    return item.nextElementSibling;
  }

  return list.firstChild;
};

const previousItem = (list: any, item: any) => {
  if (list === item) {
    return list.lastChild;
  }

  if (item && item.previousElementSibling) {
    return item.previousElementSibling;
  }

  return list.lastChild;
};

const moveFocus = (list: any, currentFocus: any, traversalFunction: any) => {
  let wrappedOnce = false;
  let nextFocus = traversalFunction(list, currentFocus);

  while (nextFocus) {
    if (nextFocus === list.firstChild) {
      if (wrappedOnce) {
        return;
      }

      wrappedOnce = true;
    }

    const nextFocusDisabled =
      nextFocus.disabled || nextFocus.getAttribute("aria-disabled") === "true";

    if (!nextFocus.hasAttribute("tabindex") || nextFocusDisabled) {
      // Move to the next element.
      nextFocus = traversalFunction(list, nextFocus);
    } else {
      nextFocus.focus();
      return;
    }
  }
};

const start = "left";
const end = "right";
const scrollLeft = "scrollLeft";

const Tabs: React.FC<TabsProps> = (props) => {
  const {
    children,
    activeTab,
    animationDuration = 300,
    navBtnCLickAnimationDuration = 300,
    selectedAnimationDuration = 300,
    isRTL = false,
    didReachEnd = () => null,
    didReachStart = () => null,
    onTabClick = () => null,
    hideNavBtnsOnMobile = true,
    hideNavBtns = false,
    tabsScrollAmount = 3,
    tabsContainerRef = null,
    tabRef = null,
    mode = "",
    tabsContainerStyle = {},
    navBtnStyle = {},
    tabsUpperContainerStyle = {},
    leftNavBtnClassName = "",
    rightNavBtnClassName = "",
    navBtnClassName = "",
    navBtnContainerClassName = "",
    tabsUpperContainerClassName = "",
    tabsContainerClassName = "",
    leftNavBtnRef = null,
    rightNavBtnRef = null,
    showTabsScroll = false,
    navBtnAs = "button",
    action,
    rightBtnIcon = <RightArrowIcon />,
    leftBtnIcon = <LeftArrowIcon />,
    getTabsBoundingClientRects = () => null,
  } = props;

  const effectiveSelectedDuration =
    props.selectedAnimationDuration !== undefined
      ? Number(props.selectedAnimationDuration)
      : Number(animationDuration);
  const effectiveNavBtnDuration =
    props.navBtnCLickAnimationDuration !== undefined
      ? Number(props.navBtnCLickAnimationDuration)
      : Number(animationDuration);

  const _tabRef = React.useRef<any>([]);
  const _tabsContainerRef = React.useRef<any>(null);
  const cancelScrollAnimRef = React.useRef<(() => void) | null>(null);
  const isAnimatingRef = React.useRef<boolean>(false);
  const activeTabRef = React.useRef<number>(activeTab);
  activeTabRef.current = activeTab;
  const isFirstMountRef = React.useRef<boolean>(true);
  const prevIsRTLRef = React.useRef<boolean>(isRTL);
  const prevWidthRef = React.useRef<number>(0);

  const [navBtnDisplay, setNavBtnDisplay] = React.useState({
    start: false,
    end: false,
  });

  const stopAnimation = React.useCallback(() => {
    if (cancelScrollAnimRef.current) {
      cancelScrollAnimRef.current();
      cancelScrollAnimRef.current = null;
    }
    isAnimatingRef.current = false;
  }, []);

  const getTabsRects = (index: number = activeTabRef.current): any => {
    const tabsContainerEl = _tabsContainerRef?.current;
    const selectedTabEl = _tabRef.current?.[index];

    let tabsContainerRects;
    let tabRects;
    if (index === undefined || index === null) {
      console.error("react-tabs-scrollable : You have to add activeTab prop");
      return {};
    }
    if (tabsContainerEl) {
      const rect = tabsContainerEl.getBoundingClientRect();
      tabsContainerRects = {
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        x: rect.x,
        y: rect.y,
        scrollLeft: tabsContainerEl.scrollLeft,
        clientWidth: tabsContainerEl?.clientWidth,
        scrollWidth: tabsContainerEl?.scrollWidth,
      };
      tabRects = selectedTabEl?.getBoundingClientRect();
    }
    getTabsBoundingClientRects({ tabsContainerRects, tabRects });
    return { tabsContainerRects, tabRects };
  };

  const clampScrollTarget = (rawTarget: number) => {
    const el = _tabsContainerRef.current;
    if (!el || !Number.isFinite(rawTarget)) return 0;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (!isRTL) {
      return Math.max(0, Math.min(maxScroll, rawTarget));
    }
    const rtlType = detectScrollType();
    if (rtlType === "negative") {
      return Math.max(-maxScroll, Math.min(0, rawTarget));
    }
    return Math.max(0, Math.min(maxScroll, rawTarget));
  };

  const updateNavBtnsState = (__tabsContainerRef = _tabsContainerRef) => {
    if (!__tabsContainerRef.current) return;
    const normalizedScrollLeft = isRTL
      ? getNormalizedScrollLeft(
          __tabsContainerRef.current,
          isRTL ? "rtl" : "ltr"
        )
      : __tabsContainerRef.current.scrollLeft;

    const scrollWidth = __tabsContainerRef.current.scrollWidth;
    const clientWidth = __tabsContainerRef.current.clientWidth;

    const showStartScroll = Math.floor(normalizedScrollLeft) > 1;
    const showEndScroll =
      Math.ceil(normalizedScrollLeft) < scrollWidth - clientWidth - 1;

    const nextStart = isRTL ? showEndScroll : showStartScroll;
    const nextEnd = isRTL ? showStartScroll : showEndScroll;

    setNavBtnDisplay((prev) => {
      if (prev.start === nextStart && prev.end === nextEnd) {
        return prev;
      }
      return {
        start: nextStart,
        end: nextEnd,
      };
    });
    didReachStart(!showStartScroll);
    didReachEnd(!showEndScroll);
  };

  const scroll = (
    scrollValue: number,
    duration: number = 300,
    animation: boolean = true
  ) => {
    const container = _tabsContainerRef.current;
    if (!container) return;

    const target = clampScrollTarget(scrollValue);
    stopAnimation();

    const currentScrollLeft = container[scrollLeft];
    if (
      !animation ||
      duration <= 0 ||
      Math.abs(currentScrollLeft - target) < 1
    ) {
      container[scrollLeft] = target;
      updateNavBtnsState(_tabsContainerRef);
      return;
    }

    isAnimatingRef.current = true;
    const cancel = animate(
      scrollLeft,
      container,
      target,
      { duration },
      () => {
        if (cancelScrollAnimRef.current === cancel) {
          cancelScrollAnimRef.current = null;
        }
        isAnimatingRef.current = false;
        updateNavBtnsState(_tabsContainerRef);
      }
    );
    if (isAnimatingRef.current) {
      cancelScrollAnimRef.current = cancel;
    }
  };

  const scrollSelectedIntoView = (
    index: number = activeTabRef.current,
    animation: boolean = true,
    isClicked?: boolean
  ) => {
    const tabsContainerEl = _tabsContainerRef.current;
    if (!tabsContainerEl) {
      return;
    }

    const { tabsContainerRects, tabRects } = getTabsRects(index);
    if (!tabsContainerRects || !tabRects) {
      return;
    }

    // Account for CSS transform: scale(...) on an ancestor container
    const unscaledWidth =
      tabsContainerEl.offsetWidth || tabsContainerRects.clientWidth;
    const scale =
      unscaledWidth > 0 && tabsContainerRects.width > 0
        ? tabsContainerRects.width / unscaledWidth
        : 1;

    const tabWidthUnscaled = tabRects.width / scale;
    const tabOffsetLeft =
      (tabRects[start] - tabsContainerRects[start]) / scale;
    const tabOffsetRight =
      (tabRects[end] - tabsContainerRects[end]) / scale;

    const centerOffset =
      tabsContainerRects.clientWidth / 2 - tabWidthUnscaled / 2;
    const endOffset = tabsContainerRects.clientWidth - tabWidthUnscaled;

    const additionalScrollValue =
      mode === "scrollSelectedToCenter" ||
      mode === "scrollSelectedToCenterFromView"
        ? centerOffset
        : mode === "scrollSelectedToEnd"
        ? endOffset
        : 0;

    if (mode === "scrollSelectedToCenterFromView" && isClicked) {
      isClicked = false;
      // Universal centering formula: works for left-clipped, right-clipped, in-view, LTR, and RTL
      const nextScrollStart =
        tabsContainerRects[scrollLeft] + tabOffsetLeft - centerOffset;
      scroll(nextScrollStart, effectiveSelectedDuration, animation);
    } else if (tabRects[start] < tabsContainerRects[start]) {
      // left side of button is out of view
      const nextScrollStart =
        tabsContainerRects[scrollLeft] +
        tabOffsetLeft -
        additionalScrollValue;
      scroll(nextScrollStart, effectiveSelectedDuration, animation);
    } else if (tabRects[end] > tabsContainerRects[end]) {
      // right side of button is out of view
      const nextScrollStart =
        tabsContainerRects[scrollLeft] +
        tabOffsetRight +
        additionalScrollValue;
      scroll(nextScrollStart, effectiveSelectedDuration, animation);
    }
  };

  const latestFnsRef = React.useRef({
    getTabsRects,
    updateNavBtnsState,
    scrollSelectedIntoView,
  });
  latestFnsRef.current = {
    getTabsRects,
    updateNavBtnsState,
    scrollSelectedIntoView,
  };

  const hasNavBtns = Boolean(navBtnDisplay.start || navBtnDisplay.end);
  React.useEffect(() => {
    if (_tabsContainerRef.current) {
      prevWidthRef.current = _tabsContainerRef.current.clientWidth;
    }
  }, [hasNavBtns, hideNavBtns]);

  React.useEffect(() => {
    const container = _tabsContainerRef.current;
    if (!container) return;

    prevWidthRef.current = container.clientWidth;

    const handleResize = debounce(() => {
      const el = _tabsContainerRef.current;
      if (!el) return;
      const currentWidth = el.clientWidth;
      latestFnsRef.current.getTabsRects(activeTabRef.current);
      latestFnsRef.current.updateNavBtnsState(_tabsContainerRef);

      // Only re-center if the container width actually changed significantly (e.g. window resize / orientation change)
      if (Math.abs(currentWidth - prevWidthRef.current) > 20) {
        prevWidthRef.current = currentWidth;
        if (!isAnimatingRef.current) {
          latestFnsRef.current.scrollSelectedIntoView(
            activeTabRef.current,
            true,
            true
          );
        }
      }
    }, 166);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      handleResize.clear();
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [isRTL]);

  React.useEffect(() => {
    const container = _tabsContainerRef.current;
    if (!container) return;

    const isRTLChanged = prevIsRTLRef.current !== isRTL;
    if (isRTLChanged) {
      prevIsRTLRef.current = isRTL;
      stopAnimation();
      container.scrollLeft = 0;
    }

    updateNavBtnsState(_tabsContainerRef);

    if (isFirstMountRef.current || isRTLChanged) {
      isFirstMountRef.current = false;
      // Wait 1 rAF on initial mount or direction switch so tab widths/fonts/dir are measured accurately, then scroll once
      const rafId = requestAnimationFrame(() => {
        if (_tabsContainerRef.current) {
          prevWidthRef.current = _tabsContainerRef.current.clientWidth;
          latestFnsRef.current.updateNavBtnsState(_tabsContainerRef);
          latestFnsRef.current.scrollSelectedIntoView(
            activeTabRef.current,
            true,
            true
          );
        }
      });
      return () => cancelAnimationFrame(rafId);
    }

    scrollSelectedIntoView(activeTab, true, true);
  }, [activeTab, isRTL]);

  const childrenCount = React.Children.count(children);
  React.useEffect(() => {
    updateNavBtnsState(_tabsContainerRef);
  }, [childrenCount]);

  React.useEffect(() => {
    return () => {
      stopAnimation();
    };
  }, [stopAnimation]);

  const onNativeTabClick = React.useCallback(
    (e: React.BaseSyntheticEvent, index: number) => {
      onTabClick(e, index);
      if (index === activeTabRef.current) {
        latestFnsRef.current.scrollSelectedIntoView(index, true, true);
      }
    },
    [onTabClick]
  );

  const handleTabsScroll = React.useMemo(
    () =>
      debounce(() => {
        latestFnsRef.current.updateNavBtnsState(_tabsContainerRef);
      }),
    []
  );
  React.useEffect(() => {
    return () => {
      handleTabsScroll.clear();
    };
  }, [handleTabsScroll]);

  const onRightNavBtnClick = (
    e?: undefined,
    _tabsScrollAmount = tabsScrollAmount
  ) => {
    const { tabsContainerRects } = getTabsRects(activeTabRef.current);
    if (!tabsContainerRects) return;
    const activeTabEl =
      _tabRef.current[activeTabRef.current] ||
      _tabRef.current.find(Boolean);
    const tabWidth = activeTabEl?.clientWidth || 120;

    scroll(
      tabsContainerRects[scrollLeft] +
        tabWidth * (Number(_tabsScrollAmount) || 3),
      effectiveNavBtnDuration
    );
  };
  const onLeftNavBtnClick = (
    e?: undefined,
    _tabsScrollAmount = tabsScrollAmount
  ) => {
    const { tabsContainerRects } = getTabsRects(activeTabRef.current);
    if (!tabsContainerRects) return;
    const activeTabEl =
      _tabRef.current[activeTabRef.current] ||
      _tabRef.current.find(Boolean);
    const tabWidth = activeTabEl?.clientWidth || 120;

    scroll(
      tabsContainerRects[scrollLeft] -
        tabWidth * (Number(_tabsScrollAmount) || 3),
      effectiveNavBtnDuration
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const list = _tabsContainerRef.current;
    const currentFocus = ownerDocument(list).activeElement;

    const role = currentFocus?.getAttribute("role");

    if (role !== "tab") {
      return;
    }

    let previousItemKey = "ArrowLeft";
    let nextItemKey = "ArrowRight";

    if (isRTL) {
      // swap previousItemKey with nextItemKey
      previousItemKey = "ArrowRight";
      nextItemKey = "ArrowLeft";
    }

    switch (event.key) {
      case previousItemKey:
        event.preventDefault();
        moveFocus(list, currentFocus, previousItem);
        break;

      case nextItemKey:
        event.preventDefault();
        moveFocus(list, currentFocus, nextItem);
        break;

      case "Home":
        event.preventDefault();
        moveFocus(list, null, nextItem);
        break;

      case "End":
        event.preventDefault();
        moveFocus(list, null, previousItem);
        break;

      default:
        break;
    }
  };

  const goToStart = () => {
    scroll(0);
  };
  const goToEnd = () => {
    const { tabsContainerRects } = getTabsRects(activeTabRef.current);
    if (!tabsContainerRects) return;
    const { scrollWidth } = tabsContainerRects;
    scroll((isRTL ? -1 : 1) * scrollWidth);
  };

  React.useImperativeHandle(
    action,
    () => ({
      onLeftNavBtnClick,
      onRightNavBtnClick,
      goToStart,
      goToEnd,
    }),
    [onLeftNavBtnClick, onRightNavBtnClick, goToStart, goToEnd]
  );

  const navBtnProps = {
    ["aria-hidden"]: "true",
    hideNavBtnsOnMobile,
    navBtnStyle,
    navBtnContainerClassName,
    navBtnAs,
  };

  const getNavBtns = () => {
    if (hideNavBtns) return null;
    let conditionalNavBtns: conditionalNavBtnsObjType = {};

    if (!navBtnDisplay.start && !navBtnDisplay.end) {
      return (conditionalNavBtns = {
        end: null,
        start: null,
      });
    }
    conditionalNavBtns[isRTL ? "end" : "start"] = (
      <NavBtn
        disabled={!navBtnDisplay[isRTL ? "end" : "start"]}
        onClick={onLeftNavBtnClick}
        ref={leftNavBtnRef}
        className={`${leftNavBtnClassName} ${navBtnClassName}`.trim()}
        {...navBtnProps}
      >
        {leftBtnIcon}
      </NavBtn>
    );

    conditionalNavBtns[isRTL ? "start" : "end"] = (
      <NavBtn
        disabled={!navBtnDisplay[isRTL ? "start" : "end"]}
        onClick={onRightNavBtnClick}
        ref={rightNavBtnRef}
        className={`${rightNavBtnClassName} ${navBtnClassName}`.trim()}
        {...navBtnProps}
      >
        {rightBtnIcon}
      </NavBtn>
    );

    return conditionalNavBtns;
  };

  const conditionalNavBtns = getNavBtns();
  return (
    <div
      className={`rts___tabs___container ${tabsUpperContainerClassName}`.trim()}
      style={tabsUpperContainerStyle}
    >
      {conditionalNavBtns?.start}

      <div
        ref={(ref) => {
          _tabsContainerRef.current = ref;
          if (tabsContainerRef) {
            tabsContainerRef.current = ref;
          }
        }}
        role="tablist"
        aria-label="tabs"
        onKeyDown={handleKeyDown}
        onScroll={handleTabsScroll}
        onTouchStart={stopAnimation}
        onWheel={stopAnimation}
        style={tabsContainerStyle}
        className={`rts___tabs ${
          !showTabsScroll ? "hide___rts___tabs___scroll" : ""
        } ${tabsContainerClassName}`.trim()}
      >
        <React.Fragment>
          {React.Children.map(children, (child, index) => {
            if (!React.isValidElement(child)) {
              return null;
            }
            const selected = index === activeTab;
            return React.cloneElement(child as any, {
              ref: (ref: HTMLDivElement) => {
                _tabRef.current[index] = ref;
                if (tabRef) {
                  if (!Array.isArray(tabRef.current)) {
                    tabRef.current = [];
                  }
                  tabRef.current[index] = ref;
                }
              },

              onClick: (e: React.BaseSyntheticEvent) => {
                onNativeTabClick(e, index);
                if (typeof child.props.onClick === "function") {
                  child.props.onClick(e);
                }
              },
              ["data-index"]: index,
              role: "tab",
              ["aria-selected"]: selected ? "true" : "false",
              tabIndex: selected ? "0" : "-1",
              selected: selected,
              className: `rts___tab rts___btn ${
                child.props.className || ""
              }`.trim(),
            });
          })}
        </React.Fragment>
      </div>

      {conditionalNavBtns?.end}
    </div>
  );
};

export default Tabs;
