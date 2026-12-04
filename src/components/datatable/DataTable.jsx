import { forwardRef } from "react";
import { AgGridReact } from "ag-grid-react";
import { CsvExportModule, ModuleRegistry } from "ag-grid-community";
import "./DataTable.css";

ModuleRegistry.registerModules([CsvExportModule]);

const DataTable = forwardRef(
  (
    {
      rows = [],
      columns = [],
      pagination = true,
      paginationPageSize = 10,
      paginationPageSizeSelector = [10, 20, 50, 100],
      paginationAutoPageSize = false,
      rowSelection = "multiple",
      isRowSelectable,
      suppressRowClickSelection = true,
      onRowSelected,
      gridOptions,
      onGridReady,
      onPaginationChanged,
      onSelectionChanged,
      headerCheckboxSelectionFilteredOnly = true,
      isCellCheckboxSelection,
      onFirstDataRendered,
      selectionColumnDef,
    },
    ref
  ) => {
    const defaultColDef = {
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
      flex: 1,
      minWidth: 120,
    };

    return (
      <div
        className="ag-theme-alpine custom-ag-grid"
        style={{
          width: "100%",
          height: "500px",
        }}
      >
        <AgGridReact
          ref={ref}
          rowData={rows}
          columnDefs={columns}
          defaultColDef={defaultColDef}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          paginationPageSizeSelector={paginationPageSizeSelector}
          paginationAutoPageSize={paginationAutoPageSize}
          rowSelection={rowSelection}
          isRowSelectable={isRowSelectable}
          suppressRowClickSelection={suppressRowClickSelection}
          suppressDragLeaveHidesColumns={true}
          suppressMovableColumns={true}
          onRowSelected={onRowSelected}
          gridOptions={gridOptions}
          onGridReady={onGridReady}
          onPaginationChanged={onPaginationChanged}
          onSelectionChanged={onSelectionChanged}
          headerCheckboxSelectionFilteredOnly={
            headerCheckboxSelectionFilteredOnly
          }
          isCellCheckboxSelection={isCellCheckboxSelection}
          onFirstDataRendered={onFirstDataRendered}
          selectionColumnDef={selectionColumnDef}
          animateRows={true}
        />
      </div>
    );
  }
);

DataTable.displayName = "DataTable";

export default DataTable;