import MarketStructurePage from '../components/MarketStructurePage'

export default function ContestableMarkets() {
  return (
    <MarketStructurePage
      title="Contestable Markets"
      definition="Contestable markets are markets where barriers to entry and exit are low, enabling potential competitors to challenge incumbent firms. The ease of entry ensures that even the threat of competition leads to more efficient behavior by existing firms, promoting market efficiency and consumer welfare."
      content={[
        {
          title: "Characteristics",
          items: [
            "Low barriers to entry and exit are fundamental to contestable markets, characterized by minimal sunk costs that allow firms to enter and exit without significant financial risks. This flexibility ensures that potential competitors can quickly respond to market opportunities and incumbent firms must remain efficient to maintain their position.",
            "Access to technology and resources is equal for both incumbent firms and potential entrants, meaning new competitors can access the same production technologies and supply chains. This level playing field reduces the traditional advantages held by established firms and promotes genuine competition.",
            "Potential competition drives efficiency even without actual market entry, as the mere threat of new competitors forces incumbent firms to operate efficiently. This characteristic ensures that firms maintain competitive pricing and service quality to deter potential entrants.",
            "Short-run supernormal profits may be achieved temporarily, but the ease of market entry means these profits attract new competitors. This dynamic ensures that excessive profits are quickly competed away, maintaining market efficiency.",
            "Perfect information availability ensures all participants, including potential entrants, have complete knowledge of market conditions. This transparency reduces information asymmetries and enables informed decision-making by all market participants."
          ]
        },
        {
          title: "Advantages",
          items: [
            "Promotes efficiency through the constant threat of new entrants, forcing incumbent firms to minimize waste and optimize operations. This pressure ensures that firms maintain competitive cost structures and pass savings on to consumers.",
            "Lower prices for consumers result from incumbent firms pricing their products competitively to deter new entrants. This pricing strategy benefits consumers while maintaining market efficiency and preventing excessive profit-taking.",
            "Innovation is encouraged as firms strive to maintain their market position through product improvements and cost reductions. The threat of new entrants motivates continuous innovation and service enhancement.",
            "Dynamic market evolution occurs as new firms bring fresh ideas and approaches to the industry. This constant potential for change keeps markets responsive to consumer needs and technological advances."
          ]
        },
        {
          title: "Disadvantages",
          items: [
            "Market instability can result from frequent entry and exit of firms, leading to unpredictable pricing and supply patterns. This volatility may create challenges for long-term planning and investment decisions.",
            "Reduced long-term investment often occurs as firms hesitate to commit significant resources due to uncertain market conditions. The inability to secure long-term profits may discourage substantial infrastructure and R&D investments.",
            "Perfect market conditions rarely exist in reality, as some degree of entry barriers or information asymmetry usually persists. These real-world limitations can prevent markets from achieving true contestability.",
            "Hit-and-run competition may emerge as firms enter markets purely for short-term profit opportunities. This behavior can lead to market disruption without contributing to long-term industry development."
          ]
        },
        {
          title: "Examples",
          items: [
            "Online retail platforms demonstrate contestability through low entry costs and minimal infrastructure requirements. New sellers can quickly establish themselves on existing platforms or create their own e-commerce presence, challenging established retailers.",
            "Low-cost airlines exemplify contestable markets where new carriers can lease aircraft and enter profitable routes. Companies like Ryanair and EasyJet have successfully challenged traditional carriers by exploiting market contestability.",
            "App development markets show high contestability with developers easily entering app stores to compete. The low cost of development tools and digital distribution enables rapid market entry and innovation.",
            "Ride-sharing services operate in contestable markets where new companies can challenge incumbents. The ability to quickly establish operations using existing technology platforms enables effective competition."
          ]
        }
      ]}
      diagrams={{
        'characteristics': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/contestable_entry_exit-jG5joOFh0J18p4Su3BI127hzLrl30O.png",
          alt: "Entry and exit conditions in contestable markets",
          title: "Market Entry and Exit Dynamics",
          description: "Illustrates how firms can enter and exit the market with minimal barriers",
          summary: "This diagram shows how low entry and exit barriers in contestable markets allow firms to freely enter when profit opportunities exist and exit when conditions become unfavorable."
        },
        'advantages': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/contestable_cost_revenue-LsujUf5BFKq8y5HhJbMcnp8gulLXQi.png",
          alt: "Cost and revenue relationships in contestable markets",
          title: "Cost and Revenue Analysis",
          description: "Shows how costs and revenues determine market behavior",
          summary: "This diagram demonstrates how the threat of entry forces firms to price efficiently, with price approaching the minimum average cost in the long run."
        },
        'examples': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/contestable_efficiency-sZoPHPBTdd05ZRJylZ8I0j4O6LwJ1Z.png",
          alt: "Dynamic efficiency in contestable markets",
          title: "Dynamic Efficiency Over Time",
          description: "Demonstrates how competition drives efficiency improvements",
          summary: "This diagram illustrates how contestable markets promote dynamic efficiency, showing cost reductions over time as firms innovate and improve their operations."
        }
      }}
    />
  )
}
