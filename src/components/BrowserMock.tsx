import { Logo } from "./Logo";

const tabs = [
  { w: 62 },
  { w: 48, loading: true },
  { w: 70 },
  { w: 40 },
  { w: 56 },
];

/** A line drawing of rippl: a column of tabs, one field, and the page as a card. */
export function BrowserMock() {
  return (
    <div className="mock" aria-label="rippl's window: a column of tabs beside the page" role="img">
      <div className="mock-side">
        <div className="mock-field">
          <span className="mock-field-text" />
        </div>
        <div className="mock-tabs">
          <span className="mock-active" />
          {tabs.map((t, i) => (
            <div key={i} className="mock-tab">
              <span className={t.loading ? "mock-ico is-loading" : "mock-ico"} />
              <span className="mock-line" style={{ width: `${t.w}%` }} />
            </div>
          ))}
        </div>
        <div className="mock-foot">
          <span className="mock-line" style={{ width: "38%" }} />
        </div>
      </div>
      <div className="mock-page">
        <div className="mock-page-inner">
          <div className="mock-hero">
            <Logo className="mock-logo" />
            <span className="mock-ring r1" />
            <span className="mock-ring r2" />
            <span className="mock-ring r3" />
          </div>
          <span className="mock-line mock-title" />
          <span className="mock-line" style={{ width: "92%" }} />
          <span className="mock-line" style={{ width: "84%" }} />
          <span className="mock-line" style={{ width: "60%" }} />
          <div className="mock-cols">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
