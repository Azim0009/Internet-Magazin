import { showCategories, showProducts } from "./dom.js";

export const url = 'http://localhost:8001/jobs'
export const urlCategories = 'http://localhost:8001/category'



export async function getProducts() {
    try {
        const {data} = await axios.get(url)
        showProducts(data)
    } catch (error) {
        console.error(error);
    }
}

export async function getCategories() {
    try {
        const {data} = await axios.get(urlCategories)
        showCategories(data)
    } catch (error) {
        console.error(error);
    }
}