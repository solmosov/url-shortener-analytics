import TablePagination from '@mui/material/TablePagination';

type PaginationProps = {
  page: number;
  size: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onSizeChange?: (size: number) => void;
  sizeOptions?: number[];
};

export default function Pagination({
  page,
  size,
  totalElements,
  onPageChange,
  onSizeChange,
  sizeOptions = [10, 20, 50],
}: PaginationProps) {
  return (
    <TablePagination
      component="div"
      count={totalElements}
      page={page}
      rowsPerPage={size}
      rowsPerPageOptions={onSizeChange ? sizeOptions : []}
      onPageChange={(_, next) => onPageChange(next)}
      onRowsPerPageChange={(event) => onSizeChange?.(Number(event.target.value))}
      labelRowsPerPage="Rows per page"
    />
  );
}