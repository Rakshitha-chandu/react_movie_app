import { Client, Databases, Query ,ID } from "appwrite";

const db_id = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const p_id = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const c_id = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

const client = new Client()
.setEndpoint('https://cloud.appwrite.io/v1')
.setProject(p_id)

const database = new Databases(client);

export const updateSearchCount = async(searchTerm,movie) =>{
    // use appwrite to check if it exists in db update count else create new and update count
    try {
        const result = await database.listDocuments(db_id,c_id,[
            Query.equal('searchTerm',searchTerm),
        ])
        if(result.documents.length > 0){
            const doc = result.documents[0];
            await database.updateDocument(db_id,c_id,doc.$id,{count: doc.count + 1},)
        }else{
            await database.createDocument(db_id,c_id,ID.unique(),{
                searchTerm,
                count:1,
                movie_id :movie.id,
                poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`})
        }
    } catch (error) {
        console.error(error);
        
    }

}

export const getTrendingMovies = async() =>{
    try {
        const result = await database.listDocuments(db_id,c_id,[
            Query.limit(5),
            Query.orderDesc("count")
        ])
        return result.documents
    } catch (error) {
        
        console.error(error);
    }
}