'use client';

import React, { useState } from 'react';
import { Table } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Chip } from '@/components/ui/chip';
import { FilterIcon, TrashIcon, Edit, Package, Tag, CheckCircle, Layers, RefreshCw  } from 'lucide-react';
import InventorySummaryCard from '@/components/summary/InventorySummaryCard';
import { Dialog } from '@/components/ui/dialog';
import Input from '@/components/ui/inputField';
import { Textarea } from '@/components/ui/textarea';

interface InventoryItem {
  id: number;
  itemName: string;
  category: string;
  availability: string;
  quantityInStock: number;
  quantityInReorder: number;
}

interface Column<T> {
  key: keyof T;
  label: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  className?: string;
  cellClass?: (item: T) => string;
  format?: (value: any) => string;
  render?: (value: any, row: T) => React.ReactNode;
}

const inventoryData: InventoryItem[] = [
  { id: 1, itemName: 'Bath Towels', category: 'Linen', availability: 'Available', quantityInStock: 120, quantityInReorder: 50 },
  { id: 2, itemName: 'Shampoo Bottles', category: 'Toiletries', availability: 'Out of Stock', quantityInStock: 0, quantityInReorder: 100 },
  { id: 3, itemName: 'Coffee Pods', category: 'Food', availability: 'Available', quantityInStock: 20, quantityInReorder: 100 },
  { id: 4, itemName: 'Room Key Cards', category: 'Electronics', availability: 'Available', quantityInStock: 500, quantityInReorder: 0 },
  { id: 5, itemName: 'Cleaning Supplies', category: 'Housekeeping', availability: 'Available', quantityInStock: 300, quantityInReorder: 50 },
  { id: 6, itemName: 'Mini Bar Snacks', category: 'Refreshments', availability: 'Low', quantityInStock: 15, quantityInReorder: 50 },
  { id: 7, itemName: 'Bed Linens', category: 'Linen', availability: 'Available', quantityInStock: 80, quantityInReorder: 30 },
  { id: 8, itemName: 'Bathrobes', category: 'Linen', availability: 'Available', quantityInStock: 10, quantityInReorder: 50 },
  { id: 9, itemName: 'Slippers', category: 'Guest Comfort', availability: 'Available', quantityInStock: 150, quantityInReorder: 50 },
  { id: 10, itemName: 'Water Bottles', category: 'Refreshments', availability: 'Available', quantityInStock: 200, quantityInReorder: 100 },
];

const categoryOptions = [
  { value: '', label: 'All Category' },
  { value: 'Linen', label: 'Linen' },
  { value: 'Toiletries', label: 'Toiletries' },
  { value: 'Food', label: 'Food' },
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Housekeeping', label: 'Housekeeping' },
  { value: 'Refreshments', label: 'Refreshments' },
  { value: 'Guest Comfort', label: 'Guest Comfort' },
];

const availabilityOptions = [
  { value: 'Available', label: 'Available' },
  { value: 'Low', label: 'Low' },
  { value: 'Out of Stock', label: 'Out of Stock' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'quantityInStock', label: 'Quantity in Stock' },
  { value: 'quantityInReorder', label: 'Quantity in Reorder' },
];

export default function InventoryPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<'add' | 'reorder' | 'edit' | 'view' | 'deleteConfirm' | null>(null);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    availability: '',
    quantityInStock: 0,
    quantityInReorder: 0,
    reorderQuantity: 0,
  });

  // Filter data by category
  const filteredData = categoryFilter
    ? inventoryData.filter(item => item.category === categoryFilter)
    : inventoryData;

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === 'newest' || sortBy === 'oldest') {
      // Assuming id represents order of addition, newest has highest id
      return sortBy === 'newest' ? b.id - a.id : a.id - b.id;
    } else if (sortBy === 'quantityInStock') {
      return sortDirection === 'asc' ? a.quantityInStock - b.quantityInStock : b.quantityInStock - a.quantityInStock;
    } else if (sortBy === 'quantityInReorder') {
      return sortDirection === 'asc' ? a.quantityInReorder - b.quantityInReorder : b.quantityInReorder - a.quantityInReorder;
    }
    return 0;
  });

  const statusColors = {
    Available: 'success',
    'Low': 'warning',
    'Out of Stock': 'error',
  };

  // Open dialog handlers
  const openDialog = (type: typeof dialogType, item: InventoryItem | null = null) => {
    setDialogType(type);
    setSelectedItem(item);

    // Initialize form data based on dialog type
    if (type === 'add') {
      setFormData({
        itemName: '',
        category: '',
        availability: 'Available',
        quantityInStock: 0,
        quantityInReorder: 0,
        reorderQuantity: 0,
      });
    } else if (type === 'edit' && item) {
      setFormData({
        itemName: item.itemName,
        category: item.category,
        availability: item.availability,
        quantityInStock: item.quantityInStock,
        quantityInReorder: item.quantityInReorder,
        reorderQuantity: 0,
      });
    } else if (type === 'reorder' && item) {
      setFormData({
        itemName: item.itemName,
        category: item.category,
        availability: item.availability,
        quantityInStock: item.quantityInStock,
        quantityInReorder: item.quantityInReorder,
        reorderQuantity: item.quantityInReorder,
      });
    }

    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setDialogType(null);
    setSelectedItem(null);
  };

  // Columns definition for the table
  const columns: Column<InventoryItem>[] = [
    { key: 'itemName', label: 'Item Name', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'availability',
      label: 'Availability',
      sortable: true,
      render: (value: string) => (
        <Chip variant="tonal" color={statusColors[value as keyof typeof statusColors] as "success" | "warning" | "error"}>{value}</Chip>
      )
    },
    { key: 'quantityInStock', label: 'Quantity in Stock', sortable: true, align: 'right' },
    { key: 'quantityInReorder', label: 'Quantity in Reorder', sortable: true, align: 'right' },
  ];

  // Actions column render
  const renderActions = (item: InventoryItem) => (
    <>
      <Button variant="outline" size="sm" className="mr-2" onClick={() => openDialog('view', item)}>View Detail</Button>
      <Button variant="primary" size="sm" onClick={() => openDialog('reorder', item)}>Reorder</Button>
      <Button variant="tonal" color="info" size="sm" onClick={() => openDialog('edit', item)}><Edit className="w-4 h-4" /></Button>
      <Button variant="tonal" color="error" size="sm" onClick={() => openDialog('deleteConfirm', item)}><TrashIcon className="w-4 h-4" /></Button>
    </>
  );

  return (
    <div className="p-6">
      <InventorySummaryCard data={inventoryData}  />
      {/* Header with search, sort, category filter, and add button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <div className="flex items-center space-x-4">
          {/* Sort dropdown */}
          <Select
            startIcon={<FilterIcon className="mr-2 w-4 h-4" />}
            clearable
            options={sortOptions}
            value={sortBy}
            onChange={(value) => {
              if (typeof value === 'string') setSortBy(value);
            }}
            placeholder="Sort by"
          />
          {/* Category dropdown */}
          <Select
            startIcon={<FilterIcon className="mr-2 w-4 h-4" />}
            clearable
            options={categoryOptions}
            value={categoryFilter}
            onChange={(value) => {
              if (typeof value === 'string') setCategoryFilter(value);
            }}
            placeholder="All Category"
          />

          <Button variant="primary" size="md" className="whitespace-nowrap" onClick={() => openDialog('add')}>
            Add Item
          </Button>
        </div>
      </div>

      {/* Table */}
      <Table
        data={sortedData}
        columns={columns}
        searchable={true}
        searchPlaceholder="Search Item, Category etc."
        pagination={true}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        sortKey={sortBy === 'newest' || sortBy === 'oldest' ? 'id' : sortBy as keyof InventoryItem}
        sortDirection={sortDirection}
        onSort={(key) => {
          if (sortBy === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
          } else {
            setSortBy(key as string);
            setSortDirection('asc');
          }
        }}
        actions={renderActions}
      />

      {/* Dialogs */}
      <Dialog isOpen={dialogOpen && dialogType === 'add'} onClose={closeDialog} title="Add Inventory Item" size="2xl"
        actions={
          <>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button onClick={closeDialog}>Save</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Item Name"
            type="text"
            value={formData.itemName}
            onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
            required
          />
          <Select
            label="Category"
            options={categoryOptions.slice(1)} // Remove "All Category" option
            value={formData.category}
            onChange={(value) => setFormData({ ...formData, category: value as string })}
            required
          />
          <Select
            label="Availability"
            options={availabilityOptions}
            value={formData.availability}
            onChange={(value) => setFormData({ ...formData, availability: value as string })}
            required
          />
          <Input
            label="Quantity in Stock"
            type="number"
            value={formData.quantityInStock}
            onChange={(e) => setFormData({ ...formData, quantityInStock: parseInt(e.target.value) || 0 })}
            min="0"
            required
          />
          <Input
            label="Quantity in Reorder"
            type="number"
            value={formData.quantityInReorder}
            onChange={(e) => setFormData({ ...formData, quantityInReorder: parseInt(e.target.value) || 0 })}
            min="0"
            required
          />
        </div>
      </Dialog>

      <Dialog isOpen={dialogOpen && dialogType === 'reorder'} onClose={closeDialog} title="Reorder Inventory Item" size="lg"
        actions={
          <>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button onClick={closeDialog}>Submit Reorder</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-2">Item: {formData.itemName}</p>
            <p className="text-sm text-gray-600 mb-4">Current Quantity in Reorder: {formData.quantityInReorder}</p>
          </div>
          <Input
            label="Reorder Quantity"
            type="number"
            value={formData.reorderQuantity}
            onChange={(e) => setFormData({ ...formData, reorderQuantity: parseInt(e.target.value) || 0 })}
            min="1"
            required
          />
        </div>
      </Dialog>

      <Dialog isOpen={dialogOpen && dialogType === 'edit'} onClose={closeDialog} title="Edit Inventory Item" size="2xl"
        actions={
        <>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button onClick={closeDialog}>Save</Button>
        </>
        }>
        <div className="space-y-4">
          <Input
            label="Item Name"
            type="text"
            value={formData.itemName}
            onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
            required
          />
          <Select
            label="Category"
            options={categoryOptions.slice(1)} // Remove "All Category" option
            value={formData.category}
            onChange={(value) => setFormData({ ...formData, category: value as string })}
            required
          />
          <Select
            label="Availability"
            options={availabilityOptions}
            value={formData.availability}
            onChange={(value) => setFormData({ ...formData, availability: value as string })}
            required
          />
          <Input
            label="Quantity in Stock"
            type="number"
            value={formData.quantityInStock}
            onChange={(e) => setFormData({ ...formData, quantityInStock: parseInt(e.target.value) || 0 })}
            min="0"
            required
          />
          <Input
            label="Quantity in Reorder"
            type="number"
            value={formData.quantityInReorder}
            onChange={(e) => setFormData({ ...formData, quantityInReorder: parseInt(e.target.value) || 0 })}
            min="0"
            required
          />
        </div>
      </Dialog>

      <Dialog isOpen={dialogOpen && dialogType === 'view'} onClose={closeDialog} title="View Inventory Item" size="xl">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Package className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold">Details for item: {selectedItem?.itemName}</h3>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Tag className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{selectedItem?.category}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Availability</p>
                  <p className="font-medium">{selectedItem?.availability}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Layers className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Quantity in Stock</p>
                  <p className="font-medium">{selectedItem?.quantityInStock}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <RefreshCw className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Quantity in Reorder</p>
                  <p className="font-medium">{selectedItem?.quantityInReorder}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Dialog>

      <Dialog isOpen={dialogOpen && dialogType === 'deleteConfirm'} onClose={closeDialog} title="Confirm Delete" size="sm"
      actions={
          <>
            <Button variant="outline" onClick={closeDialog}>Cancel</Button>
            <Button className='bg-red-500 text-white hover:bg-red-600' onClick={closeDialog}>Delete</Button>
          </>
        }
      >
        <p>Are you sure you want to delete the item: {selectedItem?.itemName}?</p>
      </Dialog>
    </div>
  );
}
