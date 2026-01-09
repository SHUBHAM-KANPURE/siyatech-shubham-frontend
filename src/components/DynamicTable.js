import React, { useEffect, useState } from "react";
import axios from "axios";
import { evaluateFormula } from "../utils/formula";

const getColumnName = (i) => String.fromCharCode(65 + i);

export default function DynamicTable() {
  const BASE = process.env.REACT_APP_API_BASE_URL;

  const [tables, setTables] = useState([]);
  const [activeTableId, setActiveTableId] = useState(null);

  const [tableName, setTableName] = useState("");
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);
  const [data, setData] = useState({});

  const createTable = async () => {
    if (!tableName.trim()) {
      alert("Table name is required");
      return;
    }

    const res = await axios.post(`${BASE}/table/create-table`, {
      name: tableName,
      rows,
      cols,
      data,
    });

    loadTables();
    loadTable(res.data._id);
  };

  const loadTables = async () => {
    const res = await axios.get(`${BASE}/table/get-table`);
    setTables(res.data);
  };

  useEffect(() => {
    loadTables();
  }, []);

  const loadTable = async (id) => {
    const res = await axios.get(`${BASE}/table/${id}`);
    setActiveTableId(id);
    setTableName(res.data.name);
    setRows(res.data.rows);
    setCols(res.data.cols);
    setData(res.data.data || {});
  };

  const saveTable = async () => {
    await axios.put(`${BASE}/table/${activeTableId}`, {
      name: tableName,
      rows,
      cols,
      data,
    });
    alert("Table saved");
  };

  const handleChange = (r, c, value) => {
    setData((prev) => ({
      ...prev,
      [`${r}-${c}`]: value,
    }));
  };

  const exportToCSV = () => {
    if (!rows || !cols) {
      alert("No table data to export");
      return;
    }

    let csvContent = "";

    csvContent += ",";
    for (let c = 0; c < cols; c++) {
      csvContent += `${getColumnName(c)},`;
    }
    csvContent += "\n";

    for (let r = 0; r < rows; r++) {
      csvContent += `${r + 1},`;
      for (let c = 0; c < cols; c++) {
        const raw = data[`${r}-${c}`] || "";
        const value = evaluateFormula(raw, data);
        csvContent += `"${value}",`;
      }
      csvContent += "\n";
    }

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${tableName || "table"}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h2>Dynamic Tables</h2>
      <div className="row p-3">
        <div className="col-6">
      <select onChange={(e) => loadTable(e.target.value)} className="form-control">
        <option value="">Select Table</option>
        {tables.map((t) => (
          <option key={t._id} value={t._id}>
            {t.name}
          </option>
        ))}
      </select>
      </div>
<div className="col-6">
      <input
        placeholder="Table Name"
        value={tableName}
        className="form-control"
        onChange={(e) => setTableName(e.target.value)}
      />
      </div>
      </div>


   <div className="d-flex justify-content-between p-3">
      <div>
        <button onClick={() => setRows(rows + 1)}  className="btn btn-primary m-2">Add Row</button>
        <button onClick={() => setCols(cols + 1)} className="btn btn-secondary m-2">Add Column</button>
        <button onClick={createTable} className="btn btn-info m-2">Create Table</button>
        
      </div>
      <div>
        {activeTableId && <button onClick={exportToCSV} className="btn btn-secondary m-2">Export CSV</button>}
      </div>
      </div>

      {rows > 0 && cols > 0 && (
        <>
        <table border="1" className="table table-responsive">
          <thead>
            <tr>
              <th></th>
              {Array.from({ length: cols }).map((_, c) => (
                <th key={c}>{getColumnName(c)}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: rows }).map((_, r) => (
                
              <tr key={r}>
                <td>{r + 1}</td>
                {Array.from({ length: cols }).map((_, c) => {
                  const raw = data[`${r}-${c}`] || "";
                  return (
                    <td key={c}>
                      <input className="form-control"
                        value={raw}
                        onChange={(e) => handleChange(r, c, e.target.value)}
                      />
                      <div style={{ fontSize: 12, color: "gray" }}>
                        {evaluateFormula(raw, data)}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div>
            {activeTableId && <button onClick={saveTable} className="btn btn-primary">Save Table</button>}
            </div>
      </>
    )}
    </div>
  );
}
