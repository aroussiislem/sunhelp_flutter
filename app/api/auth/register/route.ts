import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth'
import { validateRegister } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    // Validation
    const errors = validateRegister(body)
    if (errors.length > 0) {
      return NextResponse.json({ success: false, message: errors[0] }, { status: 400 })
    }

    // Vérifier si email existe déjà
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Un compte existe déjà avec cet email' },
        { status: 409 }
      )
    }

    // Créer l'utilisateur
    const hashed = await hashPassword(password)
    const user = await prisma.user.create({
      data: { name: name.trim(), email: email.toLowerCase(), password: hashed },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    })

    // Générer le token et définir le cookie
    const token = generateToken({ id: user.id, email: user.email, role: user.role })
    await setAuthCookie(token)

    return NextResponse.json(
      { success: true, message: 'Compte créé avec succès', data: { user, token } },
      { status: 201 }
    )
  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
