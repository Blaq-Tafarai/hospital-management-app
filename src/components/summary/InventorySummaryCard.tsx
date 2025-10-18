import React from 'react';
import { Store, Package, ShoppingCart, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface InventoryItem {
  id: number;
  itemName: string;
  category: string;
  availability: string;
  quantityInStock: number;
  quantityInReorder: number;
}

interface InventorySummaryCardProps {
  data: InventoryItem[];
}

export default function InventorySummaryCard({ data }: InventorySummaryCardProps) {
  const totalItems = data.length;
  const totalStock = data.reduce((sum, item) => sum + item.quantityInStock, 0);
  const totalReorder = data.reduce((sum, item) => sum + item.quantityInReorder, 0);
  const availableCount = data.filter(item => item.availability === 'Available').length;
  const lowCount = data.filter(item => item.availability === 'Low').length;
  const outOfStockCount = data.filter(item => item.availability === 'Out of Stock').length;

  const cards = [
    { icon: Store, value: totalItems, label: 'Total Items' },
    { icon: Package, value: totalStock, label: 'Total in Stock' },
    { icon: ShoppingCart, value: totalReorder, label: 'Total in Reorder' },
    { icon: CheckCircle, value: availableCount, label: 'Available' },
    { icon: AlertTriangle, value: lowCount, label: 'Low Stock' },
    { icon: XCircle, value: outOfStockCount, label: 'Out of Stock' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
      {cards.map((card, index) => (
        <div key={index} className="relative overflow-hidden bg-card p-4 rounded-lg border border-border">
          {/* Subtle background gradient */}
          <div className="absolute inset-0 " />
          
          {/* Animated glowing orbs */}
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse" 
               style={{ animationDuration: '4s' }} />
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-primary/20 rounded-full blur-2xl animate-pulse" 
               style={{ animationDuration: '5s', animationDelay: '1s' }} />
          
          <div className="relative flex items-center">
            <div className="p-3 bg-primary/5 rounded-full mr-4">
              <card.icon className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-sm">{card.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}