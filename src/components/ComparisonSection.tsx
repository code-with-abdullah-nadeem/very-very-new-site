import { INTERNET_COMPARISON } from '../config/site';

export function ComparisonSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technology Reference</span>
          <h2 className="section-title">How Fiber, Cable &amp; 5G Home Wireless Compare</h2>
          <p className="section-subtitle">
            Not every connection type behaves the same under real evening household traffic. Use
            this quick reference when evaluating what reaches your block.
          </p>
        </div>

        <div className="table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Network Type</th>
                <th scope="col">Typical Download</th>
                <th scope="col">Upload Behavior</th>
                <th scope="col">Typical Latency</th>
                <th scope="col">Best Household Fit</th>
              </tr>
            </thead>
            <tbody>
              {INTERNET_COMPARISON.map((row) => (
                <tr key={row.technology}>
                  <td>{row.technology}</td>
                  <td className="mono">{row.downloadRange}</td>
                  <td>{row.uploadStability}</td>
                  <td className="mono">{row.latency}</td>
                  <td>{row.idealFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
