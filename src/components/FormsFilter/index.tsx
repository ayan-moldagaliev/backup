// libraries
import {
  type ChangeEvent, type FC, type FormEvent, useState,
} from 'react';
import {
  Box, Button,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Radio,
  RadioGroup,
  Select, type SelectChangeEvent, TextField, type Theme, useTheme,
} from '@mui/material';
// configs
import { productCategories, productStatuses, productTypes } from 'components/FormsFilter/config';

interface Filters {
  status: string,
  category: string[],
  types: string[],
  fullName: string,
  dateFrom: string,
  dateTo: string,
}

interface FiltersFormProps {
  onFiltersChange: (filters: Filters) => void;
  onFiltersReset: (filters: Filters) => void;
}

const filtersValue: Filters = {
  status: '',
  category: [],
  types: [],
  fullName: '',
  dateFrom: '',
  dateTo: '',
};

const FiltersForm: FC<FiltersFormProps> = ({ onFiltersChange, onFiltersReset }) => {
  const theme = useTheme();
  const [filters, setFilters] = useState<Filters>(filtersValue);

  const handleSubmitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onFiltersChange(filters);
  };

  const handleResetForm = () => {
    setFilters(filtersValue);
    onFiltersReset(filtersValue);
  };

  const handleProductTypeChange = (event: ChangeEvent<HTMLInputElement>, type: string) => {
    const newTypes = event.target.checked
      ? [...filters.types, type]
      : filters.types.filter((t) => t !== type);

    setFilters((prev) => ({
      ...prev,
      types: newTypes,
    }));
  };

  const handleStatusSelection = (event: ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      status: event.target.value,
    }));
  };

  const handleCategorySelection = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;

    setFilters((prev) => ({
      ...prev,
      category: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const handleNameInput = (event: ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      fullName: event.target.value,
    }));
  };

  const handleDateInput = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, key: 'dateFrom' | 'dateTo') => {
    setFilters((prev) => ({
      ...prev,
      [key]: event.target.value,
    }));
  };

  function getStyles(value: string, name: string[], themeVal: Theme) {
    return {
      fontWeight: name.includes(value)
        ? themeVal.typography.fontWeightMedium
        : themeVal.typography.fontWeightRegular,
    };
  }

  return (
    <form className="filters-form" onSubmit={handleSubmitForm}>
      <FormGroup>
        <FormLabel>Тип продукта:</FormLabel>
        {productTypes.map((type) => (
          <FormControlLabel
            key={type}
            control={(
              <Checkbox
                checked={filters.types.includes(type)}
                onChange={(e) => handleProductTypeChange(e, type)}
              />
            )}
            label={type}
          />
        ))}
      </FormGroup>
      <FormControl>
        <FormLabel>Cтатус:</FormLabel>
        <RadioGroup
          name="status"
          onChange={handleStatusSelection}
          row
          value={filters.status}
        >
          {productStatuses.map((item) => (
            <FormControlLabel key={item} control={<Radio />} label={item} value={item} />
          ))}
        </RadioGroup>
      </FormControl>
      <FormControl sx={{ m: 1, width: 300 }}>
        <InputLabel>Категория</InputLabel>
        <Select
          id="category-select"
          input={<OutlinedInput label="Категория" />}
          labelId="category-label"
          multiple
          onChange={handleCategorySelection}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={value} />
              ))}
            </Box>
          )}
          value={filters.category}
        >
          {productCategories.map((category) => (
            <MenuItem
              key={category}
              style={getStyles(category, filters.category, theme)}
              value={category}
            >
              {category}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField label="Название" onChange={handleNameInput} value={filters.fullName} variant="outlined" />
      <TextField
        onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleDateInput(e, 'dateFrom')}
        type="date"
        value={filters.dateFrom}
        variant="outlined"
      />
      <TextField
        onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleDateInput(e, 'dateTo')}
        type="date"
        value={filters.dateTo}
        variant="outlined"
      />
      <div className="buttons-wrap">
        <Button onClick={handleResetForm} variant="outlined">Сбросить</Button>
        <Button type="submit" variant="contained">Применить</Button>
      </div>
    </form>
  );
};

export default FiltersForm;
