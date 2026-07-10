import { useState } from "react"
import HoldingsList from "../holdings/HoldingsList"
import OrdersList from "../orders/OrdersList"

type ActiveTab = "Stocks" | "Orders"

const tabs: ActiveTab[] = ["Stocks", "Orders"]

const HoldingsAndOrders = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("Stocks")

  return (
    <div className="overflow-hidden rounded-(--radius-card) border border-line bg-card shadow-(--shadow-card)">
      <div className="flex border-b border-line px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-4 text-sm font-semibold transition-colors cursor-pointer ${isActive ? "text-primary" : "text-faint hover:text-muted"}`}
            >
              {tab}

              {isActive && <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />}
            </button>
          )
        })}
      </div>

      <div className="p-4 sm:p-5">
        {activeTab === "Stocks" ? <HoldingsList /> : <OrdersList />}
      </div>
    </div>
  )
}

export default HoldingsAndOrders