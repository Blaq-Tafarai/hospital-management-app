"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Search, Mail, Eye, Home as HomeIcon, Settings, User, CheckCircle, Clock, Star } from "lucide-react";
import InputField from "@/components/ui/inputField";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Chip } from "@/components/ui/chip";
import { Badge } from "@/components/ui/badge";
import DatePicker from "@/components/ui/datepicker";
import { TimePicker } from "@/components/ui/timepicker";
import { Table } from "@/components/ui/table";
import FileInput from "@/components/ui/fileInput";
import { Dialog } from "@/components/ui/dialog";
import { Tabs } from "@/components/ui/tabs";
import { Toast } from "@/components/ui/toast";
import NavigationDrawer from "@/components/ui/navigationDrawer";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { ToggleSwitch } from "@/components/ui/toggleSwitch";
import { Dropdown } from "@/components/ui/dropdown";
import { RadioButton } from "@/components/ui/radioButton";
import { Stepper } from "@/components/ui/stepper";

export default function Home() {
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [testValue, setTestValue] = useState("Test input");
  const [singleSelect, setSingleSelect] = useState('');
  const [multiSelect, setMultiSelect] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof typeof sampleData[0]>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [toggleChecked, setToggleChecked] = useState(false);
  const [dropdownValue, setDropdownValue] = useState('');
  const [radioValue, setRadioValue] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const sampleData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35 },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 28 },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 32 },
  ];

  const sortedData = [...sampleData].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    } else {
      const aStr = String(aVal);
      const bStr = String(bVal);
      return sortDirection === 'asc' ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
    }
  });

  const columns = [
    { key: 'name' as const, label: 'Name', sortable: true },
    { key: 'email' as const, label: 'Email', sortable: true },
    { key: 'age' as const, label: 'Age'},
  ];

  const handleSort = (key: keyof typeof sampleData[0]) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items);
    setCurrentPage(3);
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div>
        <h1 className="text-4xl tracking-tight text-primary">Welcome to Next.js</h1>
        <p className="text-xl text-muted-foreground mt-2">
          A Next.js app with light/dark mode toggle and theme customization.
        </p>
      </div>

      {/* Features Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Features</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li>• Light/Dark mode toggle</li>
          <li>• Theme customization</li>
          <li>• Responsive sidebar navigation</li>
          <li>• Header and footer layout</li>
          <li>• Built with Next.js and Tailwind CSS</li>
        </ul>
      </div>

      {/* CTA Button */}
      <div className="space-y-4">
        <Button rounded={"none"} variant={"primary"} startIcon={<Sun className="h-4 w-4" />}>
          Get Started
        </Button>
      </div>

      {/* Input Fields Section */}
      <div>
        <h2 className="text-2xl font-semibold">Input Fields</h2>
        <InputField label="Email" type="email" placeholder="Enter your email" />
        <InputField label="Search" clearable placeholder="Search..." />
        <InputField 
          label="Password" 
          type="password" 
          placeholder="Enter your password"
          required
          variant="filled"
          rounded="rounded-full"
        />
        <InputField 
          label="Username" 
          success 
          hint="Username is available" 
        />
        <InputField label="Disabled field" disabled value="Cannot edit this" />
        <InputField label="Required field" required hint="This field is required" />
        <InputField placeholder="Enter text here" clearable />
      </div>

      {/* Input Variants and Features Test */}
      <div>
        <h2 className="text-2xl font-semibold">Input Variants and Features Test</h2>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Variants</h3>
          <InputField label="Outline (default)" placeholder="Outline variant" />
          <InputField label="Filled" variant="filled" placeholder="Filled variant" />
          <InputField label="Underline" variant="underline" placeholder="Underline variant" />

          <h3 className="text-lg font-semibold">With Icons</h3>
          <InputField label="Start Icon" startIcon={<Search className="w-4 h-4" />} placeholder="Search..." />
          <InputField label="End Icon" endIcon={<Eye className="w-4 h-4" />} placeholder="Password" />
          <InputField 
            label="Both Icons" 
            startIcon={<Mail className="w-4 h-4" />} 
            endIcon={<Eye className="w-4 h-4" />} 
            placeholder="Email with icons" 
          />

          <h3 className="text-lg font-semibold">States</h3>
          <InputField label="Error State" error hint="This is an error" placeholder="Error input" />
          <InputField label="Success State" success hint="This is success" placeholder="Success input" />
          <InputField label="Disabled State" disabled value="Disabled input" />

          <h3 className="text-lg font-semibold">Clearable</h3>
          <InputField
            label="Clearable Input"
            clearable
            value={testValue}
            onChange={(e) => setTestValue(e.target.value)}
            placeholder="Type something..."
          />

          <h3 className="text-lg font-semibold">Focus Test (click to focus)</h3>
          <InputField label="Focus Border Test" placeholder="Focus me to see primary border" />
        </div>
      </div>

      {/* Form Components Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">New Components</h2>
        
        <Textarea label="Description" placeholder="Enter description" rows={4} />
        <Textarea label="Comments" variant="filled" placeholder="Enter comments" />
        
        <Select
          label="Single Select"
          options={[
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' },
            { value: 'option3', label: 'Option 3' },
          ]}
          value={singleSelect}
          onChange={(value) => setSingleSelect(value as string)}
          clearable
          searchable
        />
        
        <Select
          label="Multi Select"
          options={[
            { value: 'apple', label: 'Apple' },
            { value: 'banana', label: 'Banana' },
            { value: 'cherry', label: 'Cherry' },
          ]}
          value={multiSelect}
          onChange={(value) => setMultiSelect(value as string[])}
          multiselect
          clearable
          searchable
          variant="filled"
        />

        {/* Date and Time Pickers */}
        <div className="space-y-2">
          <DatePicker 
            id="date-filter"
            placeholder="Select date"
            mode="range"
          />
          <DatePicker 
            id="time-filter" 
            mode="time"
            placeholder="Select time"
            label="Time Filter"
          />
        </div>

        {/* Chips and Badges */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Chips and Badges</h3>
          <div className="flex gap-2 flex-wrap">
            <Chip>Default Chip</Chip>
            <Chip variant="destructive">Destructive Chip</Chip>
            <Chip onRemove={() => {}}>Removable Chip</Chip>
            <Chip variant="filled">Filled Chip</Chip>
            <Chip color="primary" variant="tonal">Underline Chip</Chip>
            <Chip variant="success">Success Chip</Chip>
            <Chip color="error">Warning Chip</Chip>
            <Chip color={"warning"} variant="tonal">Warning Chip</Chip>
            <Chip color="info" variant="outline">Outline Chip & Color</Chip>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Badge>Default Badge</Badge>
            <Badge variant="secondary">Secondary Badge</Badge>
            <Badge variant="destructive">Destructive Badge</Badge>
            <Badge variant="outline">Outline Badge</Badge>
          </div>
        </div>

        {/* Checkbox Component */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Checkbox Component</h3>
          <div className="flex flex-col gap-2">
            <Checkbox
              label="Accept terms and conditions"
              checked={checkboxChecked}
              onChange={setCheckboxChecked}
            />
            <Checkbox
              label="Subscribe to newsletter"
              checked={false}
              onChange={() => {}}
              disabled
            />
            <Checkbox
              label="Required checkbox"
              checked={false}
              onChange={() => {}}
              required
              size="lg"
            />
          </div>
        </div>

        {/* ToggleSwitch Component */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">ToggleSwitch Component</h3>
          <div className="flex items-center gap-4">
            <span>Enable feature:</span>
            <ToggleSwitch
              checked={toggleChecked}
              onChange={setToggleChecked}
            />
            <span>{toggleChecked ? 'On' : 'Off'}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Disabled toggle:</span>
            <ToggleSwitch
              checked={true}
              onChange={() => {}}
              disabled
            />
          </div>
          <div className="flex items-center gap-4">
            <span>Small toggle:</span>
            <ToggleSwitch
              checked={false}
              onChange={() => {}}
              size="sm"
            />
          </div>
        </div>

        {/* Dropdown Component */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Dropdown Component</h3>
          <Dropdown
            label="Select an option"
            options={[
              { value: 'option1', label: 'Option 1' },
              { value: 'option2', label: 'Option 2' },
              { value: 'option3', label: 'Option 3' },
            ]}
            value={dropdownValue}
            onChange={setDropdownValue}
          />
          <Dropdown
            label="Disabled Dropdown"
            options={[
              { value: 'a', label: 'A' },
              { value: 'b', label: 'B' },
            ]}
            disabled
          />
          <Dropdown
            label="Small Dropdown"
            options={[
              { value: 'small1', label: 'Small 1' },
              { value: 'small2', label: 'Small 2' },
            ]}
            size="sm"
          />
        </div>

        {/* Radio Button Component */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Radio Button Component</h3>
          <div className="flex flex-col gap-2">
            <RadioButton
              name="test-radio"
              value="radio1"
              checked={radioValue === 'radio1'}
              onChange={setRadioValue}
              label="Radio Option 1"
            />
            <RadioButton
              name="test-radio"
              value="radio2"
              checked={radioValue === 'radio2'}
              onChange={setRadioValue}
              label="Radio Option 2"
            />
            <RadioButton
              name="test-radio"
              value="radio3"
              checked={radioValue === 'radio3'}
              onChange={setRadioValue}
              label="Radio Option 3"
              required
              size="lg"
            />
          </div>
          <div className="flex flex-col gap-2">
            <RadioButton
              name="disabled-radio"
              value="disabled1"
              checked={false}
              onChange={() => {}}
              label="Disabled Radio"
              disabled
            />
            <RadioButton
              name="size-radio"
              value="large"
              checked={false}
              onChange={() => {}}
              label="Large Radio"
              size="lg"
            />
          </div>
        </div>

        {/* File Input */}
        <div>
          <FileInput 
            accept="image/*" 
            onChange={(e) => console.log(e.target.files)} 
          />
        </div>

        {/* Skeleton Components */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Skeleton Components</h3>
          <div className="space-y-2">
            <Skeleton shape="text" />
            <Skeleton shape="rectangle" size="sm" className="w-24" />
            <Skeleton shape="rectangle" size="md" className="w-48" />
            <Skeleton shape="rectangle" size="lg" className="w-72" />
            <Skeleton shape="circle" size="md" className="w-12 h-12" />
            <div className="flex space-x-2">
              <Skeleton shape="circle" size="sm" className="w-8 h-8" />
              <div className="space-y-1">
                <Skeleton shape="text" className="w-32" />
                <Skeleton shape="text" className="w-24" />
              </div>
            </div>
          </div>
        </div>

        {/* Dialog Component */}
        <div>
          <Button onClick={() => setIsDialogOpen(true)}>Open Dialog</Button>
          <Dialog
            isOpen={isDialogOpen}
            onClose={() => setIsDialogOpen(false)}
            title="Test Dialog"
            size="md"
            actions={
              <>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setIsDialogOpen(false)}>Confirm</Button>
              </>
            }
          >
            <p>This is a test dialog content. You can put any content here.</p>
            <InputField label="Name" placeholder="Enter your name" />
          </Dialog>
        </div>

        {/* Tabs Component */}
        <div>
          <Tabs
            tabs={[
              {
                id: 'tab1',
                label: 'Home',
                startIcon: <HomeIcon className="w-4 h-4" />,
                content: <div><h3>Content for Home</h3><p>This is the home tab content.</p></div>
              },
              {
                id: 'tab2',
                label: 'Settings',
                startIcon: <Settings className="w-4 h-4" />,
                endIcon: <Eye className="w-4 h-4" />,
                content: <div><h3>Content for Settings</h3><p>This is the settings tab content.</p></div>
              },
              {
                id: 'tab3',
                label: 'Profile',
                endIcon: <User className="w-4 h-4" />,
                content: <div><h3>Content for Profile</h3><p>This is the profile tab content.</p></div>
              }
            ]}
            defaultActiveId="tab1"
          />
        </div>

        {/* Filled Tabs Variant */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Filled Tabs Variant</h3>
          <Tabs
            variant="filled"
          
            tabs={[
              {
                id: 'filled1',
                label: 'Dashboard',
                startIcon: <HomeIcon className="w-4 h-4" />,
                content: <div><h3>Dashboard Content</h3><p>Overview of your data.</p></div>
              },
              {
                id: 'filled2',
                label: 'Analytics',
                startIcon: <Settings className="w-4 h-4" />,
                content: <div><h3>Analytics Content</h3><p>Charts and graphs.</p></div>
              }
            ]}
            defaultActiveId="filled1"
          />
        </div>

        {/* Table and Pagination */}
        <div className="space-y-2">
          <Table
            data={sortedData}
            columns={columns}
            sortKey={sortKey}
            sortDirection={sortDirection}
            onSort={handleSort}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={(itemsPerPage) => setItemsPerPage(itemsPerPage)}
            itemsPerPageOptions={[5, 10, 25]}
            pagination
            searchable
            searchPlaceholder="Search..."
            hoverable
            title="Table with Pagination"
            selectable
            emptyStateTitle="No results found"
            emptyStateDescription="Try adjusting your search or filter to find what you're looking for."
          />
        </div>

        {/* Toast Component */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Toast Component</h3>
          <Button onClick={() => setShowToast(true)}>Show Toast</Button>
        </div>
      </div>

      {/* Getting Started Section */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Getting Started</h3>
        <p className="text-muted-foreground">
          Use the theme toggle in the header to switch between light and dark modes.
          Click the customization icon in the header to access theme customization.
        </p>
        <div className="space-y-4">
          <InputField 
            label="Password" 
            type="password" 
            placeholder="Enter your password"
            required
            variant="filled"
            rounded="rounded-full"
          />
        </div>
      </div>

      {/* Navigation Drawer */}
      <Button onClick={() => setIsDrawerOpen(true)}>Open Navigation Drawer</Button>
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        location="bottom"
      >
        <div>hello</div>
      </NavigationDrawer>

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message="This is a toast notification!"
          variant="info"
          position="top-right"
          duration={3000}
          onClose={() => setShowToast(false)}
        />
      )}

      {/* Stepper Component Test */}
      <div className="my-8 card">
        <h2 className="text-2xl font-semibold mb-4">Stepper Component</h2>
        <Stepper
          steps={[
            { title: 'Step 1', description: 'Description for step 1', startIcon: <CheckCircle className="w-4 h-4" />, content: <div>Content for Step 1</div> },
            { title: 'Step 2', description: 'Description for step 2', startIcon: <Clock className="w-4 h-4" />, content: <div>Content for Step 2</div> },
            { title: 'Step 3', description: 'Description for step 3', startIcon: <Star className="w-4 h-4" />, content: <div>Content for Step 3</div> },
            { title: 'Step 4', description: 'Description for step 4', content: <div>Content for Step 4</div> },
          ]}
          currentStep={currentStep}
        />
        <div className="mt-4 flex space-x-4">
          <button
            className="px-4 py-2 bg-primary text-primary-foreground rounded disabled:opacity-50"
            onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 bg-primary text-primary-foreground rounded disabled:opacity-50"
            onClick={() => setCurrentStep((prev) => Math.min(prev + 1, 3))}
            disabled={currentStep === 3}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}