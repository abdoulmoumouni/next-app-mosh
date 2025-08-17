import prisma from "@/prisma/client"
import { NextRequest, NextResponse } from "next/server"
import schema from "../schema"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    const product = await prisma.product.findUnique({
        where: { id: parseInt(params.id) }
    })
    return NextResponse.json(product)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
    const isProductExist = await prisma.product.findUnique({
        where : {id : parseInt(params.id)}
    })
    if(!isProductExist){
        return NextResponse.json({error : "Error product"}, { status: 402 })
    }
    const body = await request.json()
    const validation = schema.safeParse(body)
    if (!validation.success) {
        return NextResponse.json(validation.error.issues, { status: 402 })
    }
    const product = await prisma.product.update({
        where: { id: parseInt(params.id) },
        data: {
            name: body.name,
            price: body.price
        }
    })
    return NextResponse.json(product)
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    const isProductExist = await prisma.product.findUnique({
        where : {id : parseInt(params.id)}
    })
    if(!isProductExist){
        return NextResponse.json({error : "Error product 01"}, { status: 402 })
    }
    await prisma.product.delete({
        where: { id: parseInt(params.id) }
    })
    return NextResponse.json('product delete successfully')
}
