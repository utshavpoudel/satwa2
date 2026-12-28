const Arrow = () => <span aria-hidden="true">↗</span>

const Newsletter = ({
  email,
  setEmail,
  subscribed,
  onSubscribe,
}) => (
  <section className="newsletter" id="journal">
    <div>
      <p className="eyebrow">A note from the mountains</p>
      <h2>
        Good things,
        <br />
        <em>occasionally.</em>
      </h2>
    </div>

    <div className="newsletter-form">
      {subscribed ? (
        <p className="success">You’re on the list. Welcome to Sattwa ✦</p>
      ) : (
        <>
          <p>
            Join our little circle for new rituals, thoughtful ideas, and 10%
            off your first order.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (email) {
                onSubscribe()
              }
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              aria-label="Your email address"
            />
            <button type="submit">
              <Arrow />
            </button>
          </form>
        </>
      )}
    </div>
  </section>
)

export default Newsletter
