import { NextRequest, NextResponse } from "next/server"
import { saveContactMessage } from "@/lib/email"

// Add timeout configuration
export const maxDuration = 10 // Maximum execution time in seconds
export const dynamic = 'force-dynamic' // Ensure dynamic rendering

export async function POST(request: NextRequest) {
  try {
    // Parse request with timeout protection
    const data = await Promise.race([
      request.json(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 5000)
      )
    ]) as any

    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return NextResponse.json(
        { error: "Missing required fields" }, 
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email format" }, 
        { status: 400 }
      )
    }

    // Save to MongoDB with timeout protection
    const result = await Promise.race([
      saveContactMessage(data),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Database timeout')), 8000)
      )
    ]) as any
    
    return NextResponse.json(
      { 
        success: true, 
        message: "Message received! We'll get back to you soon.",
        ...result 
      },
      { 
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        }
      }
    )
  } catch (error) {
    console.error("Contact form error:", error)
    
    // Handle specific errors
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          { 
            error: "Request timeout - please try again", 
            details: "The server took too long to respond" 
          }, 
          { status: 408 } // Request Timeout
        )
      }
    }
    
    return NextResponse.json(
      { 
        error: "Failed to save contact message", 
        details: error instanceof Error ? error.message : "Unknown error" 
      }, 
      { status: 500 }
    )
  }
}

// Add OPTIONS method for CORS
export async function OPTIONS(request: NextRequest) {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    }
  )
}