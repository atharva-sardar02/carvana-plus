import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';

interface FilterState {
  search: string;
  make: string;
  bodyStyle: string;
  minPrice: string;
  maxPrice: string;
  minYear: string;
  maxYear: string;
  condition: string;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export default function FilterSidebar({ filters, onFilterChange, onClearFilters }: FilterSidebarProps) {
  const updateFilter = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const makes = ['All Makes', 'Honda', 'Toyota', 'Ford', 'BMW', 'Tesla', 'Mercedes-Benz', 'Chevrolet'];
  const bodyStyles = ['All Body Styles', 'sedan', 'suv', 'truck', 'coupe', 'convertible', 'wagon'];
  const conditions = ['All Conditions', 'new', 'used', 'certified'];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <div className="bg-card border rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label>Search</Label>
        <Input
          placeholder="Search vehicles..."
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
        />
      </div>

      {/* Make */}
      <div className="space-y-2">
        <Label>Make</Label>
        <Select value={filters.make} onValueChange={(value) => updateFilter('make', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Makes" />
          </SelectTrigger>
          <SelectContent>
            {makes.map((make) => (
              <SelectItem key={make} value={make}>
                {make}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Body Style */}
      <div className="space-y-2">
        <Label>Body Style</Label>
        <Select value={filters.bodyStyle} onValueChange={(value) => updateFilter('bodyStyle', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Body Styles" />
          </SelectTrigger>
          <SelectContent>
            {bodyStyles.map((style) => (
              <SelectItem key={style} value={style}>
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <Label>Price Range</Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => updateFilter('minPrice', e.target.value)}
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => updateFilter('maxPrice', e.target.value)}
          />
        </div>
      </div>

      {/* Year Range */}
      <div className="space-y-2">
        <Label>Year</Label>
        <div className="grid grid-cols-2 gap-2">
          <Select value={filters.minYear} onValueChange={(value) => updateFilter('minYear', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Min Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Any">Any</SelectItem>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.maxYear} onValueChange={(value) => updateFilter('maxYear', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Max Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Any">Any</SelectItem>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Condition */}
      <div className="space-y-2">
        <Label>Condition</Label>
        <Select value={filters.condition} onValueChange={(value) => updateFilter('condition', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Conditions" />
          </SelectTrigger>
          <SelectContent>
            {conditions.map((condition) => (
              <SelectItem key={condition} value={condition}>
                {condition.charAt(0).toUpperCase() + condition.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

