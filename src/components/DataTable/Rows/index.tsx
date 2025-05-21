// types
import type { DataTableRowsProps } from 'components/DataTable/Rows/rows.type';

const Rows = ({ data, formatDate }: DataTableRowsProps) => (
  <tbody className="data-table__body">
    {data.map((item) => (
      <tr key={item.id} className="data-table__row">
        <td className="data-table__cell">{item.id}</td>
        <td className="data-table__cell">{item.fullName}</td>
        <td className="data-table__cell">{formatDate(item.date)}</td>
        <td className="data-table__cell">{item.status}</td>
        <td className="data-table__cell">{item.category}</td>
      </tr>
    ))}
  </tbody>
);

export default Rows;
