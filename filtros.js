export const filtrarMayores = (usuarios) => {

    return usuarios.filter(usuario => usuario.edad >= 18);
};