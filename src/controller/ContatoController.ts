import Contato from "../model/Contato.js";
import { type Request, type Response } from 'express';
import { type ContatoDTO } from "../interface/ContatoDTO.js";

class ContatoController extends Contato {
    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const listaDecontatos: Array<Contato> = await Contato.listarContatos() ?? [];
            return res.status(200).json(listaDecontatos)
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível obter a lista de contatos." });
        }
    }

    static async contato(req: Request, res: Response): Promise<Response> {
        try {
            const idContato: number = parseInt(req.params.idContato as string);
            const respostaModel = await Contato.buscarContato(idContato);
            return res.status(200).json(respostaModel);
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível obter informações do contato." });
        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            const dadosContatoRcebido: ContatoDTO = req.body;

            const respostaModelo = await Contato.cadastrarContato(dadosContatoRcebido);

            if (respostaModelo) {
                return res.status(201).json({ mensagem: "Contato cadastrado com sucesso."});
            } else {
                return res.status(400).json ({ mensagem: "Não foi possível cadastrar o contato. Verifique se as informações estão corretas."});
            }
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({ mensagem: "Não foi possível inserir o contato." });
        }
    }

    static async remover(req: Request, res: Response): Promise<Response> {
        try {
            const idContato = parseInt(req.params.idContato as string);

            if (isNaN(idContato) || idContato <=0) {
                return res.status(400).json({mensagem: "ID inválido."})
            }

            const respostaModelo = await Contato.removerContato(idContato);

            if (respostaModelo) {
                return res.status(200).json({mensagem: "Contato removido com sucesso"});
            } else {
                return res.status(500).json ({mensagem: "Não foi possível remover o contato. Verifique se as informações estão corretas."})
            }
        } catch (error) {
            console.error(`Erro no modelo. ${error}`);
            return res.status(500).json({mensagem: "Não foi possível remover o contato."});
        }
    }
}

export default ContatoController;