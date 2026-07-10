import { useAsync } from '../hooks/useAsync';
import { fetchPortfolioData } from '../services/portfolioService';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import NetWorthCard from '../components/dashboard/NetWorthCard';
import AllocationCard from '../components/dashboard/AllocationCard';
import AccountGroups from '../components/dashboard/AccountGroups';
import HoldingsAndOrders from '../components/dashboard/HoldingsAndOrders';
import { useState } from 'react';

const DashboardPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data } = useAsync(fetchPortfolioData);

  return (
    <div className="flex min-h-screen bg-page">
      <Sidebar
        userName={data?.user.name ?? 'Trove User'}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 p-4 lg:p-6 max-w-300 w-full mx-auto">
          <div className="space-y-4 lg:space-y-5 animate-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
              <NetWorthCard />
              <AllocationCard />
            </div>

            <AccountGroups />

            <HoldingsAndOrders />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardPage