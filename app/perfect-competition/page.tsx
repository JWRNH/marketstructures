import MarketStructurePage from '../components/MarketStructurePage'

export default function PerfectCompetition() {
  return (
    <MarketStructurePage
      title="Perfect Competition"
      description="A market structure with many buyers and sellers, homogeneous products, and no barriers to entry or exit."
      definition="Perfect competition is a market structure characterized by many buyers and sellers, homogeneous products, and no barriers to entry or exit. Firms are price takers, meaning they accept the prevailing market price determined by supply and demand forces."
      content={[
        {
          title: "Characteristics",
          items: [
            "Many buyers and sellers participate in the market, ensuring that no single entity can influence the market price. This large number of participants creates a highly competitive environment where individual actions have minimal impact on overall market conditions.",
            "Products are homogeneous, meaning they are identical or nearly identical across all sellers. This uniformity eliminates the need for product differentiation and ensures that consumers base their purchasing decisions solely on price.",
            "Perfect information is available to all market participants, including knowledge of prices, product quality, and market conditions. This transparency allows for efficient decision-making and prevents information asymmetry.",
            "There are no barriers to entry or exit, allowing firms to easily join or leave the market. This flexibility promotes competition and ensures that resources are allocated efficiently in response to market signals.",
            "Firms are price takers, accepting the market-determined price for their products. Unable to influence prices, companies focus on optimizing their production levels to maximize profits at the given market price."
          ]
        },
        {
          title: "Advantages",
          items: [
            "Efficient allocation of resources is achieved as prices reflect true market demand and supply. This efficiency ensures that resources are directed to their most valued uses, maximizing overall economic welfare.",
            "Lower prices for consumers result from intense competition among firms. As companies strive to remain competitive, they are forced to keep prices low and operate at maximum efficiency, benefiting consumers.",
            "Firms have a strong incentive for innovation and cost reduction to remain competitive. While product differentiation is limited, companies must continually seek ways to improve their production processes and reduce costs.",
            "Optimal social welfare is achieved as the market produces the quantity of goods that maximizes consumer and producer surplus. This outcome represents the most efficient use of society's resources."
          ]
        },
        {
          title: "Disadvantages",
          items: [
            "Lack of product differentiation limits consumer choice and may not cater to diverse preferences. While this ensures price competition, it can result in a market that doesn't fully address varied consumer needs and wants.",
            "Limited economies of scale can occur as firms may not grow large enough to fully capitalize on cost advantages. This limitation can result in higher production costs compared to other market structures.",
            "The market may experience instability due to rapid entry and exit of firms. While this flexibility promotes efficiency, it can lead to short-term disruptions in supply and employment as the market adjusts.",
            "There is little incentive for research and development beyond cost-cutting measures. The inability to differentiate products or charge premium prices can discourage investments in significant product innovations."
          ]
        },
        {
          title: "Examples",
          items: [
            "Agricultural markets, such as those for wheat, corn, and soybeans, often exhibit characteristics close to perfect competition. Farmers produce largely homogeneous products and are typically price takers in the global commodity markets.",
            "Foreign exchange markets for major currencies demonstrate many features of perfect competition. With numerous buyers and sellers and standardized products, individual traders have minimal impact on exchange rates.",
            "Stock markets for highly liquid stocks of large companies show competitive characteristics. With many traders and readily available information, prices quickly adjust to reflect market conditions.",
            "Some commodities markets, like those for precious metals or energy resources, can approach perfect competition. These markets often have standardized products and many participants on both the supply and demand sides."
          ]
        }
      ]}
      diagrams={{
        'characteristics': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image2-kTRFGbNUWQ38nnde3c7W6D0NremauO.png",
          alt: "Market-level supply and demand curves showing market clearing price",
          title: "Market Clearing Price",
          description: "Shows how market supply and demand determine the equilibrium price that all firms must accept",
          summary: "This diagram illustrates the demand and supply curves in perfect competition, showing how the market clearing price is determined by the intersection of these curves. All firms must accept this price as they are price takers in this market structure."
        },
        'advantages': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fJiwvs88yFgDgjBZUiM8F1nyjZSqQf.png",
          alt: "Firm-level diagram showing profit maximization in perfect competition",
          title: "Profit Maximization in Perfect Competition",
          description: "Demonstrates how firms maximize profit where MC intersects with MR=AR=D",
          summary: "This diagram shows the efficiency achieved in perfect competition in the long run. The firm's marginal cost (MC) curve intersects with its marginal revenue (MR), average revenue (AR), and demand (D) curves at the point where price equals marginal cost, ensuring allocative efficiency."
        },
        'examples': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/diagram3-shortrun-5bRH7IP35iWnSDAHyLGKIWwBhaFqax.png",
          alt: "Short-Run Losses in Perfect Competition",
          title: "Short-Run Market Equilibrium",
          description: "Illustrates how firms operate in the short run with potential supernormal profits",
          summary: "This diagram explains short-run losses in perfect competition where average revenue (AR) is less than average total cost (ATC). It shows how firms may continue to operate in the short run as long as they can cover their average variable costs."
        },
        'long-run': {
          src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/diagram3-longterm-bEFn5jBw568DhjSCNLt9gWoh0OddqY.png",
          alt: "Long-Run Equilibrium in Perfect Competition",
          title: "Long-Run Market Equilibrium",
          description: "Shows how firms achieve normal profits in the long run",
          summary: "This diagram highlights long-run equilibrium in perfect competition where all firms earn normal profit. The average revenue (AR) curve is tangent to the average total cost (ATC) curve, indicating that firms are producing at the minimum point of their long-run average cost curve."
        }
      }}
    />
  )
}
