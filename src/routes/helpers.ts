//
// App path
//

export const pathPublic: { [k: string]: string } = {
  home: '/',
  productDetails: '/product/:idOrSlug'
}

export const pathPrivate: { [k: string]: string } = {
  accountSettings: '/account-settings'
}

export const path: { [k: string]: string } = Object.assign({}, pathPublic, pathPrivate)


export const checkPathMatch = (
  pathname: string,
  path: { [k: string]: string }
) => {
  let isMatch = false

  const allPath = Object.keys(path).map((key) => path[key])
  const pathFirstSection = pathname.split('/')[1]

  allPath.forEach((p) => {
    if(p.slice(1) === pathFirstSection) isMatch = true
  })
  return isMatch
}