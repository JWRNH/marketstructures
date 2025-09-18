import MarketStructurePage from '../components/MarketStructurePage'

export default function MonopolisticCompetition() {
  return (
    <MarketStructurePage
      title="Monopolistic Competition"
      definition="A market structure where many firms sell similar but differentiated products. Each firm has some market power due to product differentiation, but faces competition from close substitutes, leading to a blend of monopolistic and competitive elements."
      content={[
        {
          title: "Characteristics",
          items: [
            "Many sellers and buyers participate in the market, creating a competitive environment. This large number of participants ensures that no single firm has significant market power.",
            "Product differentiation is a key feature, with firms distinguishing their offerings through branding, features, or quality. This differentiation allows companies to create unique value propositions.",
            "Low barriers to entry and exit allow firms to easily join or leave the market. This flexibility promotes competition and innovation.",
            "Each firm faces a downward-sloping demand curve, indicating some pricing power. This characteristic allows companies to set prices slightly above marginal cost.",
            "Non-price competition, such as advertising and product development, plays a crucial role in market success."
          ]
        },
        {
          title: "Advantages",
          items: [
            "Greater variety of products benefits consumers by offering more choices. This diversity allows customers to find products that closely match their preferences.",
            "Innovation and creativity are encouraged as firms strive to differentiate their products. This constant drive for uniqueness can lead to improved product quality.",
            "Dynamic efficiency results from competitive pressures, pushing firms to continually improve their offerings.",
            "Consumer sovereignty is enhanced as firms respond to diverse consumer preferences and demands."
          ]
        },
        {
          title: "Disadvantages",
          items: [
            "Excess capacity often leads to resource inefficiency in the long run. Firms operate below their optimal scale to maintain product variety.",
            "Higher costs due to excessive branding and advertising can inflate prices. These marketing expenses may not always translate into tangible benefits.",
            "Inefficiency in long-run equilibrium results in firms earning only normal profits.",
            "Lack of productive and allocative efficiency in the long run can lead to suboptimal resource allocation."
          ]
        },
        {
          title: "Examples",
          items: [
            "Restaurants: Each establishment offers unique menus and dining experiences while competing in the same market.",
            "Retail Clothing: Fashion brands differentiate through style, quality, and branding while selling similar basic items.",
            "Personal Care Products: Different brands of toothpaste, shampoo, and soap compete through product differentiation.",
            "Book Publishing: Publishers compete with differentiated titles and formats in the same general market."
          ]
        }
      ]}
      diagrams={{
        'characteristics': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mp1-PHbBluWDd1VolDBkav1EOeqPD3da6b.png",
          alt: "Short-Run Equilibrium in Monopolistic Competition",
          title: "Short-Run Market Structure",
          description: "Shows how firms can earn supernormal profits in the short run due to product differentiation.",
          summary: "This diagram illustrates the short-run equilibrium where firms can earn above-normal profits."
        },
        'advantages': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mp2-KQFiBDUXZXGb8Osg9Z3yDn9XnNiruL.png",
          alt: "Long-Run Equilibrium in Monopolistic Competition",
          title: "Long-Run Adjustment",
          description: "Demonstrates how entry of new firms eliminates supernormal profits in the long run.",
          summary: "The long-run equilibrium shows how competition leads to normal profits."
        }
      }}
    />
  )
}
