import React, { useEffect, useState } from "react";
import {
  Item,
  Option,
  getStatusOptions,
  getColorOptions,
} from "../services/ItemService.ts";
import "../App.css";

interface ItemModalProps {
  item: Item | null;
  onClose: () => void;
  onSave: (item: Item) => void;
}

const ItemModal: React.FC<ItemModalProps> = ({ item, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    partNumber: "",
    erpPartNumber: "",
    revLevel: "",
    partStatusId: 0,
    colorId: 0,
    description1: "",
    description2: "",
  });

  const [statusOptions, setStatusOptions] = useState<Option[]>([]);
  const [colorOptions, setColorOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);

  // Load dropdown options
  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const [statuses, colors] = await Promise.all([
          getStatusOptions(),
          getColorOptions(),
        ]);
        setStatusOptions(statuses);
        setColorOptions(colors);
      } catch (error) {
        console.error("Error loading dropdown data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDropdowns();
  }, []);

  // Populate form when editing or reset when adding
  useEffect(() => {
    if (item) {
      setFormData({
        partNumber: item.partNumber || "",
        erpPartNumber: item.erpPartNumber || "",
        revLevel: item.revLevel || "",
        partStatusId: item.partStatusId || 0,
        colorId: item.colorId || 0,
        description1: item.description1 || "",
        description2: item.description2 || "",
      });
    } else {
      setFormData({
        partNumber: "",
        erpPartNumber: "",
        revLevel: "",
        partStatusId: 0,
        colorId: 0,
        description1: "",
        description2: "",
      });
    }
  }, [item]);

  // Save handler
  const handleSave = () => {
    if (!formData.partNumber || !formData.erpPartNumber) {
      alert("Please fill Item Number and ERP Number");
      return;
    }

    onSave({
      id: item?.id,
      ...formData,
    });
  };

  // Show loading screen while dropdowns load
  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal-card">
          <div className="modal-header">
            <h3>Loading...</h3>
          </div>
          <div className="modal-body">
            <p>Please wait while dropdown data is loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{item ? "Edit Item" : "Add Item"}</h3>
          <button className="modal-close" onClick={onClose}>
            ✖
          </button>
        </div>

        <div className="modal-body">
          {[
            {
              label: "Item Number",
              key: "partNumber",
              placeholder: "Enter item number",
            },
            {
              label: "ERP Item Number",
              key: "erpPartNumber",
              placeholder: "Enter ERP item number",
            },
            {
              label: "Rev Level",
              key: "revLevel",
              placeholder: "Enter rev level",
            },
            {
              label: "Description 1",
              key: "description1",
              placeholder: "Enter description 1",
            },
            {
              label: "Description 2",
              key: "description2",
              placeholder: "Enter description 2",
            },
          ].map((field) => (
            <div className="form-group" key={field.key}>
              <label>{field.label}</label>
              <input
                type="text"
                placeholder={field.placeholder}
                value={(formData as any)[field.key]}
                onChange={(e) =>
                  setFormData({ ...formData, [field.key]: e.target.value })
                }
              />
            </div>
          ))}

          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.partStatusId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  partStatusId: Number(e.target.value),
                })
              }
            >
              <option value={0}>Select status</option>
              {statusOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Color</label>
            <select
              value={formData.colorId}
              onChange={(e) =>
                setFormData({ ...formData, colorId: Number(e.target.value) })
              }
            >
              <option value={0}>Select color</option>
              {colorOptions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {item ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemModal;
