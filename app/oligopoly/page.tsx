import MarketStructurePage from '../components/MarketStructurePage'

export default function Oligopoly() {
  return (
    <MarketStructurePage
      title="Oligopoly"
      definition="A market structure characterized by a few large firms that dominate the market. These firms are interdependent, and their strategic decisions significantly impact competitors, leading to complex market dynamics and strategic behavior."
      content={[
        {
          title: "Characteristics",
          items: [
            "Few large firms dominate the market, typically ranging from two to ten major players. This concentration of market power allows these firms to have significant influence over pricing and industry standards.",
            "High barriers to entry exist, such as substantial startup costs, economies of scale, and regulatory hurdles. These barriers protect incumbent firms from new competition, maintaining their market dominance.",
            "Products may be homogeneous (like in the steel industry) or differentiated (as in the automobile industry). The level of product differentiation often determines the intensity of non-price competition among firms.",
            "Significant mutual interdependence among firms means that strategic decisions by one firm often prompt reactions from competitors. This interdependence can lead to complex pricing strategies and market behaviors.",
            "Price stickiness is common due to the fear of price wars. Firms are often reluctant to change prices, knowing that competitors may match price cuts, potentially leading to reduced profits for all parties involved."
          ]
        },
        {
          title: "Advantages",
          items: [
            "Economies of scale can lead to lower production costs as firms operate at a large scale. This efficiency can result in lower prices for consumers and increased profitability for firms.",
            "High potential for innovation exists due to large-scale operations and significant R&D budgets. Oligopolistic firms often have the resources to invest in cutting-edge technologies.",
            "Product variety and quality improvements benefit consumers through enhanced products and services. Competition drives firms to differentiate and improve their offerings.",
            "Market stability is generally higher compared to more fragmented markets. The presence of a few large firms can lead to more predictable market conditions."
          ]
        },
        {
          title: "Disadvantages",
          items: [
            "Risk of collusion (cartels) leading to anti-competitive pricing is a significant concern. Firms may coordinate their actions to artificially inflate prices.",
            "Allocative inefficiency often occurs due to prices exceeding marginal costs. This pricing strategy allows firms to earn above-normal profits but results in deadweight loss.",
            "Market power abuse, such as predatory pricing, can occur. Dominant firms may temporarily lower prices to unsustainable levels to drive out competitors.",
            "Reduced consumer choice may result if firms converge on similar product offerings. This limitation can stifle innovation and reduce market diversity."
          ]
        },
        {
          title: "Examples",
          items: [
            "Automobile Industry: Major car manufacturers like Toyota, Volkswagen, and General Motors dominate the global market.",
            "Telecommunications: Major carriers in most countries operate in oligopolistic markets with few competitors.",
            "Commercial Aircraft Manufacturing: Boeing and Airbus dominate the large commercial aircraft market globally.",
            "Soft Drink Industry: Coca-Cola and PepsiCo control a significant portion of the global soft drink market."
          ]
        }
      ]}
      diagrams={{
        'characteristics': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ol1-YN1mE1qlwgX0JnLzOGwFTS0m5hHqD6.png",
          alt: "Kinked Demand Curve in Oligopoly",
          title: "Kinked Demand Curve",
          description: "Shows why prices in oligopolies tend to be rigid. If a firm increases prices, competitors won't follow, causing demand to drop significantly. If it lowers prices, competitors match, resulting in minimal gain.",
          summary: "The kinked demand curve explains price rigidity in oligopolistic markets."
        },
        'advantages': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ol2-gGsUvPgo0OBRoqQlrxAOdYpLLarWKU.png",
          alt: "Collusion and Cartels in Oligopoly",
          title: "Industry Concentration",
          description: "Demonstrates how oligopolistic market structure can lead to economies of scale and efficiency gains.",
          summary: "This diagram shows the potential benefits of concentrated market power in oligopolies."
        }
      }}
    />
  )
}
