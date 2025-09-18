'use client'

import { motion } from 'framer-motion'
import MarketStructurePage from '../components/MarketStructurePage'

export default function Monopoly() {
  return (
    <MarketStructurePage
      title="Monopoly"
      definition="A market structure characterized by a single firm dominating supply, with no close substitutes for its product or service. This exclusive control over a product or service gives the monopolist significant market power."
      content={[
        {
          title: "Characteristics",
          items: [
            "Barriers to Entry: Monopolies maintain their position through high barriers to entry. These can include legal barriers (patents, licenses), economic barriers (economies of scale), technological superiority, or control over essential resources.",
            "Price Maker: With the monopolistic firm as a price maker, it will create price-covering overheads including the higher price above marginal cost, which results in excess profit or supernormal profit.",
            "Single Seller: The market consists of a single firm that dominates the entire supply of a product or service, giving them significant control over price and output decisions.",
            "No Close Substitutes: The product or service offered has no direct competitors, making demand relatively inelastic as consumers have limited alternatives.",
            "Significant Market Power: The monopolist can influence market prices by controlling supply, often leading to higher prices and reduced consumer welfare.",
            "Market Concentration: In a monopoly, the market concentration is at its maximum, with a single firm controlling 100% of the market share. This concentration allows the firm to exert considerable influence over market conditions, including price, quality, and availability of goods or services."
          ]
        },
        {
          title: "Advantages",
          items: [
            "Economies of Scale: Monopolies can often produce at lower average costs due to their large scale of operations, potentially leading to cost efficiencies.",
            "Research and Development: Large profits can be reinvested into R&D, potentially leading to innovation and technological advancement.",
            "Stability: Monopolies can provide stable services in industries where multiple competing firms might be inefficient.",
            "Resource Allocation: In certain natural monopolies, centralized control can lead to more efficient resource allocation and reduced duplication of infrastructure.",
            "Long-term Planning: With a secure market position, monopolies can engage in long-term planning and investment, which may be beneficial in industries requiring significant capital expenditure or long development cycles.",
            "Quality Control: In some cases, monopolies can maintain consistent quality standards across their products or services, as they don't face pressure to cut corners to compete on price."
          ]
        },
        {
          title: "Disadvantages",
          items: [
            "Higher Prices: Monopolies can charge higher prices due to lack of competition, potentially harming consumers and reducing market efficiency. This pricing power often results in a transfer of wealth from consumers to the monopolist.",
            "Inefficiency: Without competitive pressure, monopolies may become less efficient over time and have reduced incentives to minimize costs. This can lead to X-inefficiency, where the firm operates inside its production possibility frontier.",
            "Reduced Consumer Choice: Consumers have limited or no alternatives to choose from, potentially leading to lower quality products or services. This lack of choice can also stifle innovation in product development and features.",
            "Potential for Abuse: Monopolies may use their market power to engage in unfair practices or stifle innovation in the industry. This can include predatory pricing to eliminate potential competitors or tying arrangements that force consumers to buy additional products.",
            "Deadweight Loss: The higher prices and reduced output associated with monopolies create a deadweight loss to society, representing the lost economic value due to the inefficient allocation of resources.",
            "Reduced Innovation: While monopolies may have resources for R&D, they may lack the competitive pressure that drives continuous innovation. This can lead to slower technological progress in the industry over time.",
            "Political Influence: Large monopolies may exert significant influence on political processes to maintain their market position, potentially leading to regulatory capture and policies that favor the monopolist over public interest.",
            "Income Inequality: The concentration of market power in a single firm can contribute to wider income inequality, as the benefits of the industry are largely captured by a small group of shareholders and executives."
          ]
        },
        {
          title: "Examples",
          items: [
            "Utility Companies: Local water and electricity providers often operate as natural monopolies due to the high infrastructure costs. These companies typically face regulation to ensure fair pricing and service quality.",
            "Patent-Protected Products: Pharmaceutical companies with exclusive rights to produce specific medications. For instance, a company with a patent on a unique drug treatment can operate as a temporary monopoly.",
            "Technology Platforms: Companies that dominate specific digital markets through network effects and economies of scale. Examples include search engines (Google), social media platforms (Facebook), or operating systems (Microsoft Windows in personal computing).",
            "Historical Examples: Standard Oil in the late 19th and early 20th centuries dominated the oil industry before its breakup. Similarly, AT&T held a monopoly over telephone services in the U.S. until its divestiture in 1984.",
            "Local Monopolies: In some areas, a single company might have exclusive rights to provide cable TV or internet services, creating a local monopoly.",
            "Sports Leagues: Major sports leagues like the NFL or NBA can be considered monopolies in their respective sports, controlling the market for professional games and player contracts.",
            "De Beers: Historically controlled a significant portion of the global diamond market, though its monopoly has decreased in recent years.",
            "National Postal Services: In many countries, the national postal service has a legal monopoly on certain types of mail delivery.",
            "Intellectual Property Monopolies: Companies holding key patents or copyrights can effectively create temporary monopolies in specific technological or creative domains."
          ]
        }
      ]}
      diagrams={{
        'characteristics': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mon1-V8KJpEb7okP6YzYUd6iNnGVIVdnHtY.png",
          alt: "Profit Maximization in Monopoly showing demand, marginal cost, and marginal revenue curves",
          title: "Profit Maximization in Monopoly",
          description: "This diagram shows how monopolists maximize profit at the intersection of marginal cost (MC) and marginal revenue (MR). The demand curve indicates market power, while the gap between price and marginal cost represents monopoly profit.",
          summary: "The diagram illustrates how a monopolist sets price and quantity to maximize profits, showing the deadweight loss to society."
        },
        'economies-of-scale': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mon2-RL4DJu1gxJZmbmcbI3DfHF8zbcUmhC.png",
          alt: "Long Run Average Cost curve showing economies of scale in monopoly",
          title: "Economies of Scale in Monopoly",
          description: "The Long Run Average Cost (LRAC) curve demonstrates how larger firms can achieve lower average costs through economies of scale, giving monopolies a natural cost advantage.",
          summary: "This diagram shows how monopolies can benefit from economies of scale, potentially leading to lower production costs."
        }
      }}
    />
  )
}
