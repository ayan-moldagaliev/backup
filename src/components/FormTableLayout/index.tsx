/* eslint-disable */
// libraries
import { type FC, useEffect, useState } from 'react';
import axios from 'axios';
// components
import FiltersForm from 'components/FormsFilter';
import TableSection from 'components/FormTable';

interface Filters {
  status: string;
  category: string[];
  types: string[];
  fullName: string;
  dateFrom: string;
  dateTo: string;
}

export interface Data {
  id: number;
  fullName: string;
  date: string;
  status: string;
  category: string;
  description: string;
  type: string;
}

const FormTableLayout: FC = () => {
  const [data, setData] = useState<Data[]>([]);
  const [filteredData, setFilteredData] = useState<Data[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/data.json');
        const products = response.data.products;
        setData(products);
        setFilteredData(products);
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
      }
    };

    fetchData();
  }, []);

  const handleFiltersChange = (filters: Filters) => {
    const result = data.filter((item) => {
      const matchesStatus = filters.status ? item.status === filters.status : true;
      const matchesCategory = filters.category.length
        ? filters.category.includes(item.category)
        : true;
      const matchesType = filters.types.length
        ? filters.types.includes(item.type)
        : true;
      const matchesFullName = filters.fullName
        ? item.fullName.toLowerCase().includes(filters.fullName.toLowerCase())
        : true;
      const matchesDateFrom = filters.dateFrom ? item.date >= filters.dateFrom : true;
      const matchesDateTo = filters.dateTo ? item.date <= filters.dateTo : true;

      return (
        matchesStatus
          && matchesCategory
          && matchesType
          && matchesFullName
          && matchesDateFrom
          && matchesDateTo
      );
    });

    setFilteredData(result);
  };

  return (
    <>
      <FiltersForm
        onFiltersChange={handleFiltersChange}
        onFiltersReset={handleFiltersChange}
      />
      <TableSection data={filteredData} />
    </>
  );
};

export default FormTableLayout;
