const trustItems = [
  ['✦', 'Small batch', 'Made with intention'],
  ['♧', 'Pure ingredients', 'Nothing unnecessary'],
  ['⌁', 'From the Himalayas', 'A story in every sip'],
  ['♡', 'Kindly packaged', 'Good for gifting'],
]

const TrustRow = () => (
  <section className="trust-row">
    {trustItems.map(([icon, title, description]) => (
      <div key={title}>
        <span>{icon}</span>
        <p>
          <strong>{title}</strong>
          <br />
          {description}
        </p>
      </div>
    ))}
  </section>
)

export default TrustRow
