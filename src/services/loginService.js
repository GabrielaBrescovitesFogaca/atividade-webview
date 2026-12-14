import {
    createUserWithEmailAndPassword, // Função importada para criar o usuário
    signInWithEmailAndPassword, // Função importada para o login
    sendPasswordResetEmail, // Função importada para redefinição de senha
    sendEmailVerification, // Função importada para verificar o e-mail
    signOut
} from 'firebase/auth';
import { auth } from '../utils/firebase-init';
import UsuarioRepository from '../repositories/UsuarioRepository';

const usuarioRepository = new UsuarioRepository()

function useAuthService() {

    const cadastrarEmailSenha = async (usuario) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, usuario.email, usuario.senha);

            usuario.setId(userCredential.user.uid)
            await usuarioRepository.salvar(usuario)

            await sendEmailVerification(userCredential.user); // Se você precisa de confirmação de e-mail
            await signOut(auth); // Desloga o usuário após o cadastro

        } catch (error) {
            throw error;
        }
    }

    const loginEmailSenha = async (usuario) => {
        try {
            await signInWithEmailAndPassword(auth, usuario.email, usuario.senha);
        } catch (error) {
            throw error;
        }
    }

    const buscarUsuario = async (id) => {
        try {
            const usuarioBusca = await usuarioRepository.buscarId(id)
            return usuarioBusca
        } catch (error) {
            throw error
        }
    }

    const recuperarSenha = async (usuario) => {
        try {
            await sendPasswordResetEmail(auth, usuario.email);
        } catch (error) {
            throw error;
        }
    }

    const atualizarPerfil = async (usuario) => {
        try {
            await usuarioRepository.salvar(usuario)
        } catch (error) {
            throw error
        }
    }

    return { cadastrarEmailSenha, loginEmailSenha, recuperarSenha, buscarUsuario, atualizarPerfil };
}

export default useAuthService;