import React, { useState, useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../App.css";

import ItemModal from "../components/ItemModal.tsx";
import ConfirmModal from "../components/ConfirmModal.tsx";
import Pagination from "../components/Pagination.tsx";

import {
  Item,
  Option,
  getItems,
  saveItem,
  deleteItem,
  getStatusOptions,
  getColorOptions,
} from "../services/ItemService.ts";

const ItemsPage: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const [statusOptions, setStatusOptions] = useState<Option[]>([]);
  const [colorOptions, setColorOptions] = useState<Option[]>([]);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [totalCount, setTotalCount] = useState(0);

  // Sorting
  const [sortColumn, setSortColumn] = useState<string>("Id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Load items and dropdowns
  useEffect(() => {
    loadItems(currentPage, pageSize, sortColumn, sortDirection);
    loadOptions();
  }, [currentPage, pageSize, sortColumn, sortDirection]);

  const loadItems = async (
    page = 1,
    size = pageSize,
    sort = sortColumn,
    direction = sortDirection
  ) => {
    try {
      const data = await getItems(page, size, sort, direction);
      setItems(data.items);
      setTotalCount(data.totalCount);
    } catch (error) {
      console.error("Error loading items:", error);
    }
  };

  const loadOptions = async () => {
    try {
      const [statuses, colors] = await Promise.all([
        getStatusOptions(),
        getColorOptions(),
      ]);
      setStatusOptions(statuses);
      setColorOptions(colors);
    } catch (error) {
      console.error("Error loading dropdown options:", error);
    }
  };

  // Modals
  const openAddModal = () => {
    setSelectedItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item: Item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  // CRUD Handlers
  const handleSave = async (item: Item) => {
    try {
      await saveItem(item);
      await loadItems(currentPage, pageSize, sortColumn, sortDirection);
      setModalOpen(false);
    } catch (error) {
      console.error("Error saving item:", error);
    }
  };

  const handleDeleteClick = (id: number) => {
    setItemToDelete(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (itemToDelete !== null) {
      try {
        await deleteItem(itemToDelete);
        await loadItems(currentPage, pageSize, sortColumn, sortDirection);
      } catch (error) {
        console.error("Error deleting item:", error);
      } finally {
        setConfirmOpen(false);
        setItemToDelete(null);
      }
    }
  };

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  // Search filter
  const filteredItems = items.filter((i) =>
    [
      i.partNumber,
      i.erpPartNumber,
      i.revLevel,
      i.partStatusName,
      i.colorName,
      i.description1,
      i.description2,
    ]
      .filter(Boolean)
      .some((field) => field!.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="items-page-container">
      <h2 className="page-title">Items</h2>

      {/* Items List */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Item List</h3>
          <div className="card-header-actions">
            <input
              type="text"
              placeholder="Search"
              className="search-input pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-primary" onClick={openAddModal}>
              + Add Item
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-wrapper">
          <table className="styled-table">
            <thead>
              <tr>
                {[
                  { key: "partNumber", label: "Item Number" },
                  { key: "erpPartNumber", label: "ERP Number" },
                  { key: "revLevel", label: "Rev Level" },
                  { key: "partStatusName", label: "Status" },
                  { key: "colorName", label: "Color" },
                  { key: "description1", label: "Description 1" },
                  { key: "description2", label: "Description 2" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="sortable"
                  >
                    {col.label}{" "}
                    {sortColumn === col.key && (
                      <span>{sortDirection === "asc" ? "▲" : "▼"}</span>
                    )}
                  </th>
                ))}
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.partNumber || "-"}</td>
                    <td>{item.erpPartNumber || "-"}</td>
                    <td>{item.revLevel || "-"}</td>
                    <td>{item.partStatusName || "-"}</td>
                    <td>{item.colorName || "-"}</td>
                    <td>{item.description1 || "-"}</td>
                    <td>{item.description2 || "-"}</td>
                    <td>
                      <button
                        className="btn-icon btn-edit"
                        onClick={() => openEditModal(item)}
                        title="Edit"
                      >
                        <i className="fa-regular fa-pen-to-square"></i>
                      </button>
                      <button
                        className="btn-icon btn-delete"
                        onClick={() => handleDeleteClick(item.id!)}
                        title="Delete"
                      >
                        <i className="fa-regular fa-trash-can"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="no-data">
                    No items found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          pageSize={pageSize}
          totalCount={totalCount}
          onPageChange={(page) => setCurrentPage(page)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Modals */}
      {modalOpen && (
        <ItemModal
          item={selectedItem}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      )}

      {confirmOpen && (
        <ConfirmModal
          isOpen={confirmOpen}
          message="Are you sure you want to delete this item?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </div>
  );
};

export default ItemsPage;
