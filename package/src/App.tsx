import React from "react";
import { Tabs, Tab, TabScreen } from "./lib";
import "./lib/rts.css";

const modes = [
  "scrollSelectedToCenterFromView",
  "scrollSelectedToCenter",
  "scrollSelectedToEnd",
  "",
] as const;

const App = () => {
  const [activeTab, setActiveTab] = React.useState(14);
  const [isRTL, setIsRTL] = React.useState(false);
  const [mode, setMode] = React.useState<any>("scrollSelectedToCenterFromView");
  const [simulateSidebar, setSimulateSidebar] = React.useState(true);
  const [simulateScaledPreview, setSimulateScaledPreview] =
    React.useState(false);

  const onBtnClick = () => {
    setIsRTL((prev) => !prev);
  };

  React.useEffect(() => {
    document.body.dir = !isRTL ? "ltr" : "rtl";
  }, [isRTL]);

  const _tabRef = React.useRef<any>([]);
  const _tabsContainerRef = React.useRef<any>(null);
  const rightNavRef = React.useRef<any>(null);
  const leftNavRef = React.useRef<any>(null);
  const action = React.useRef<any>(null);

  const onTabClick = (e: any, index: number) => {
    setActiveTab(index);
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "16px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          alignItems: "center",
          marginBottom: "16px",
          padding: "12px",
          background: "#f8f9fa",
          borderRadius: "8px",
          border: "1px solid #dee2e6",
        }}
      >
        <button onClick={onBtnClick}>
          Direction: {isRTL ? "← RTL" : "LTR →"}
        </button>
        <button onClick={() => action.current?.goToStart()}>goToStart</button>
        <button onClick={() => action.current?.goToEnd()}>goToEnd</button>
        <button onClick={() => action.current?.onLeftNavBtnClick()}>
          scroll left
        </button>
        <button onClick={() => action.current?.onRightNavBtnClick()}>
          scroll right
        </button>

        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          Mode:
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            {modes.map((m) => (
              <option key={m} value={m}>
                {m || "default (scroll into view)"}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <input
            type="checkbox"
            checked={simulateSidebar}
            onChange={(e) => setSimulateSidebar(e.target.checked)}
          />
          Simulate Admin Sidebar (260px offset)
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <input
            type="checkbox"
            checked={simulateScaledPreview}
            onChange={(e) => setSimulateScaledPreview(e.target.checked)}
          />
          Simulate Scaled Preview (scale 0.85)
        </label>
      </div>

      <div style={{ display: "flex", gap: "16px" }}>
        {simulateSidebar && (
          <aside
            style={{
              width: "260px",
              flexShrink: 0,
              background: "#212529",
              color: "#fff",
              padding: "16px",
              borderRadius: "8px",
            }}
          >
            <strong>Admin Sidebar (260px)</strong>
            <p style={{ fontSize: "13px", opacity: 0.8 }}>
              Tests that container X offset does not cause opposite-direction
              scrolling when clicking tabs.
            </p>
          </aside>
        )}

        <main
          style={{
            flex: 1,
            minWidth: 0,
            transform: simulateScaledPreview ? "scale(0.85)" : undefined,
            transformOrigin: "top center",
          }}
        >
          <div
            style={{
              position: "sticky",
              top: 0,
              background: "white",
              zIndex: 99,
              border: "1px solid #eee",
              borderRadius: "8px",
              padding: "4px 8px",
            }}
          >
            <Tabs
              activeTab={activeTab}
              tabRef={_tabRef}
              tabsContainerRef={_tabsContainerRef}
              onTabClick={onTabClick}
              isRTL={isRTL}
              mode={mode}
              rightNavBtnRef={rightNavRef}
              leftNavBtnRef={leftNavRef}
              action={action}
            >
              {[...Array(40).keys()].map((item) => (
                <Tab key={item}>Category Tab {item}</Tab>
              ))}
            </Tabs>
          </div>

          {[...Array(40).keys()].map((item) => (
            <TabScreen key={item} activeTab={activeTab} index={item}>
              <div
                style={{
                  marginTop: "16px",
                  padding: "24px",
                  background: "#fff",
                  border: "1px solid #e9ecef",
                  borderRadius: "8px",
                  // Alternate height between short and tall to toggle browser vertical scrollbar on tab click
                  minHeight: item % 2 === 0 ? "200px" : "1200px",
                }}
              >
                <h3>
                  Active Panel: Category Tab {item} (
                  {item % 2 === 0
                    ? "Short content — no vertical scrollbar"
                    : "Tall content — triggers vertical scrollbar & ResizeObserver"}
                  )
                </h3>
                <p>
                  Clicking between even and odd tabs toggles the page height to
                  verify that ResizeObserver never snaps back to Tab 0 or
                  scrolls in the opposite direction.
                </p>
              </div>
            </TabScreen>
          ))}
        </main>
      </div>
    </div>
  );
};

export default App;

