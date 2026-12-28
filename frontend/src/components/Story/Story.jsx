import storyReference from '../../assets/story-reference.png'

const Arrow = () => <span aria-hidden="true">↗</span>

const Story = () => (
  <section className="story section-pad" id="story">
    <div className="story-image">
      <img src={storyReference} alt="A Himalayan farmer tending a field" />
      <span className="image-caption">
        Grown with patience
        <br />
        in the foothills
      </span>
    </div>

    <div className="story-copy">
      <p className="eyebrow">Our way of making</p>
      <h2>
        From the earth,
        <br />
        <em>with respect.</em>
      </h2>
      <p>
        We work with ingredients that have long been part of Himalayan life.
        Each blend is made in small batches, preserving its character and
        honouring the people and places it comes from.
      </p>
      <a className="text-link" href="#journal">
        Read our story <Arrow />
      </a>
      <div className="signature">
        Sattwa <span>Himalayan</span>
      </div>
    </div>
  </section>
)

export default Story
