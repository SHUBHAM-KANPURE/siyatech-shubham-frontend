import React from "react";
import { Link } from "react-router-dom";
import DynamicTable from "./DynamicTable";

export default function ManageTables() {
  return (
    <>
      <div className="mt-5">
        {/* <h1>ManageTables</h1> */}
        <DynamicTable />
      </div>
    </>
  );
}
