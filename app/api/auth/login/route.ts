import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth'
import { validateLogin } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validation
    const errors = validateLogin(body)
    if (errors.length > 0) {
      return NextResponse.json({ success: false, message: errors[0] }, { status: 400 })
    }

    // Trouver l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    // Message générique pour éviter d'indiquer si l'email existe
    if (!user || !(await verifyPassword(password, user.password))) {
      return NextResponse.json(
        { success: false, message: 'Email ou mot de passe incorrect' },
        { status: 401 }
      )
    }

    // Générer le token et définir le cookie
    const token = generateToken({ id: user.id, email: user.email, role: user.role })
    await setAuthCookie(token)

    const { password: _, ...safeUser } = user

    return NextResponse.json({
      success: true,
      message: 'Connexion réussie',
      data: { user: safeUser, token },
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
