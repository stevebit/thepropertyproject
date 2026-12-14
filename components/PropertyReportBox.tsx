import { Reveal } from "@/components/Reveal";

export function PropertyReportBox() {
  return (
    <section className="report-band" aria-labelledby="report-title">
      <div className="wrap">
        <Reveal>
        <form className="report-box" action="/report" method="get">
          <div className="report-head">
            <p className="kicker">Complimentary estimate</p>
            <h2 id="report-title">Access your instant complimentary Property Report</h2>
          </div>
          <fieldset className="report-kinds">
            <legend className="sr-only">Report type</legend>
            <label className="report-pill">
              <input type="radio" name="kind" value="sales" defaultChecked />
              <span>Sales report</span>
            </label>
            <label className="report-pill">
              <input type="radio" name="kind" value="rental" />
              <span>Rental report</span>
            </label>
          </fieldset>
          <div className="report-row">
            <label className="sr-only" htmlFor="home-report-address">
              Property address
            </label>
            <input
              id="home-report-address"
              name="address"
              placeholder="Enter a Perth property address..."
              autoComplete="street-address"
              required
            />
            <button className="btn btn-primary" type="submit">
              Find Out
            </button>
          </div>
        </form>
        </Reveal>
      </div>
    </section>
  );
}
