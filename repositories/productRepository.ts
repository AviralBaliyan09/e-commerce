import { AppDataSource } from "../db/data-source";
import { Product } from "../entities/Product";


const productRepository =
    AppDataSource.getRepository(Product);



// Create Product

const createProduct = async (
    productData: Partial<Product>
): Promise<Product> => {


    const product =
        productRepository.create(productData);


    return await productRepository.save(product);

};




// Get ALL Products

const findAllProducts = async (): Promise<Product[]> => {


    return await productRepository.find({

        relations:{
            user:true
        },

        order:{
            id:"DESC"
        }

    });

};




// Find Product By ID

const findProductById = async (
    id:number
):Promise<Product | null>=>{


    return await productRepository.findOne({

        where:{
            id
        },

        relations:{
            user:true
        }

    });

};




// Update Product

const updateProduct = async (
    id:number,
    productData:Partial<Product>
):Promise<Product | null>=>{


    await productRepository.update(
        id,
        productData
    );


    return await findProductById(id);

};




// Delete Product

const deleteProduct = async (
    id:number
):Promise<void>=>{


    await productRepository.delete(id);

};



export default {

    createProduct,

    findAllProducts,

    findProductById,

    updateProduct,

    deleteProduct

};