export function validateRegister(data: any) {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2)
    errors.push('Le nom doit contenir au moins 2 caractères')

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.push('Email invalide')

  if (!data.password || data.password.length < 8)
    errors.push('Le mot de passe doit contenir au moins 8 caractères')

  if (data.password && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(data.password))
    errors.push('Le mot de passe doit contenir 1 majuscule, 1 minuscule et 1 chiffre')

  return errors
}

export function validateLogin(data: any) {
  const errors: string[] = []

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.push('Email invalide')

  if (!data.password)
    errors.push('Le mot de passe est requis')

  return errors
}
