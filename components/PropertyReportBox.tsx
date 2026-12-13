export function PropertyReportBox() {
  return (
    <section className="report-band" aria-labelledby="report-title">
      <div className="wrap">
        <form className="report-box" action="/report" method="get">
          <h2 id="report-title">Access your instant complimentary Property Report</h2>
          <fieldset className="report-kinds">
            <legend className="sr-only">Report type</legend>
            <label className="check">
              <input type="radio" name="kind" value="sales" defaultChecked />
              Sales report
            </label>
            <label className="check">
              <input type="radio" name="kind" value="rental" />
              Rental report
            </label>
          </fieldset>
          <div className="report-row">
            <label className="sr-only" htmlFor="home-report-address">
              Property address
            </label>
            <input
              id="home-report-address"
              name="address"
              placeholder="Enter property address"
              autoComplete="street-address"
              required
            />
            <button className="btn btn-primary" type="submit">
              Find Out
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
