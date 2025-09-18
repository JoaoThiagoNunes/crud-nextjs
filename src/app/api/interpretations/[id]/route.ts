import { Databases } from "appwrite";
import client from "../../../../../lib/appwrite_client";
import { NextResponse } from "next/server";
import { RequestStore } from "next/dist/server/app-render/work-unit-async-storage.external";



const database = new Databases(client);


// Fetch a specific interpretation
async function fetchInterpretation(id: string) {
    try{
        const interpretation = await database.getDocument(
            process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
            "interpretations",
            id,
        );
        return interpretation;
    } catch (error){
        console.error("Error fetching interpretation:", error);
        throw new Error("Failed to fetch interpretation");
    }
}

// Delete a specific interpretation
async function deleteInterpretation(id: string){
    try {
        const interpretation = await database.deleteDocument(
            process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
            "interpretations",
            id,
        );
    } catch (error) {
        console.log("Error deleting interpretation:", error);
        throw new Error("Failed to delete interpretation");
    }
}


// Update a specific interpretation
async function updateInterpretation(id: string, data: {term: string, interpretation: string}){
    try {
        const response = await database.updateDocument(
            process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string, 
            "interpretations",
            id,
            data,
        );
        return response;
    } catch (error) {
        console.log("Error update interpretation:", error);
        throw new Error("Failed to update interpretation");
    }
}


//Metodos 
export async function GET(req: Request, { params }: { params: {id: string}}) {
    try {
        const id = params.id;
        const interpretations = await fetchInterpretation(id);
        return NextResponse.json({interpretations});
    } catch (error) {
        return NextResponse.json(
            {error: "Failed to fetch interpretations"},
            {status: 500}
        );
    }
}

export async function DELETE(req: Request, {params}: {params: {id: string}}) {
    try {
        const id = params.id;
        await deleteInterpretation(id);
        return NextResponse.json({message: "Interpretation deleted"});
    }catch (error) {
        return NextResponse.json(
            {error: "Failed to delete interpretations"},
            {status: 500}
        );
    }
}

export async function PUT(req: Request, {params}: {params: {id: string}}) {
    try {
        const id = params.id;
        const {term, interpretation} = await req.json();
        await updateInterpretation(id, {term, interpretation});
        return NextResponse.json({message: "Interpretation has been updated!"});
    }catch (error) {
        return NextResponse.json(
            {error: "Failed to update interpretations"},
            {status: 500}
        );
    }
}

