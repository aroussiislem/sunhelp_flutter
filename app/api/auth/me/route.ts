import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

export async function GET() {
  try {
    const payload = await getCurrentUser()
    if (!payload) {
      return NextResponse.json({ success: false, message: 'Non authentifié' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    })

    if (!user) {
      return NextResponse.json({ success: false, message: 'Utilisateur introuvable' }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: { user } })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
/*

 Vérifier si l’utilisateur est connecté (JWT)

 Récupérer son ID depuis le token

 Chercher ses informations dans la base
 Retourner ses données sécurisées
 Bloquer si non authentifié
 Bloquer si utilisateur supprimé */
