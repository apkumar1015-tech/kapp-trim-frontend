// src/services/ItemService.ts
import axios from "axios";
const isLocal = window.location.hostname === "localhost";
const API_BASE = isLocal
  ? "https://localhost:7117"
  : "http://10.131.175.181:8081";

export interface Item {
  id?: number;
  partNumber: string;
  erpPartNumber: string;
  revLevel: string;
  description1?: string;
  description2?: string;
  partStatusId?: number;
  colorId?: number;
  partStatusName?: string; // for display
  colorName?: string;  // for display
}

export interface Option {
  value: number;
  label: string;
}
export interface PaginatedList<T> {
  totalCount: number;
  items: T[];
}

export const getItems = async (pageNo = 1, pageSize = 10,sortBy = "Id",sortDirection: "asc" | "desc" = "asc"): Promise<PaginatedList<Item>> => {
   try {
    const res = await axios.get(`${API_BASE}/Part`, {
      params: { pageNo, pageSize, sortBy, sortDirection },
    });
    const data = res.data.result;
    return {
      totalCount: data.totalCount,
      items: data.items,
    };
  } catch (err) {
    console.error("Error fetching items:", err);
    return { totalCount: 0, items: [] };
  }
};

// Add/Edit item
export const saveItem = async (item: Item): Promise<Item> => {
  if (item.id) {
    const res = await axios.put(`${API_BASE}/Part/${item.id}`, item, {
      headers: { "Content-Type": "application/json" },
    });
    return res.data.result;
  } else {
    const res = await axios.post(`${API_BASE}/Part`, item, {
      headers: { "Content-Type": "application/json" },
    });
    return res.data.result;
  }
};

//Delete item
export const deleteItem = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/Part/${id}`);
};

export const getStatusOptions = async (): Promise<Option[]> => {
  try {
    const res = await axios.get(`${API_BASE}/Part/GetPartStatus`);
    if (res.data?.isSuccess && Array.isArray(res.data.result)) {
      return res.data.result.map((item: any) => ({
        value: item.id,
        label: item.status,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching status options:", error);
    return [];
  }
};

export const getColorOptions = async (): Promise<Option[]> => {
  try {
    const res = await axios.get(`${API_BASE}/Part/GetColor`);
    if (res.data?.isSuccess && Array.isArray(res.data.result)) {
      return res.data.result.map((item: any) => ({
        value: item.id,
        label: item.colorCodeName,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching color options:", error);
    return [];
  }
};

