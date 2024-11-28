package service;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.sql.Date;

import com.google.gson.Gson;
import com.google.gson.JsonObject;

import dao.UsuarioDAO;
import model.Usuario;
import spark.Request;
import spark.Response;

public class UsuarioService {

	private final UsuarioDAO usuarioDAO;
	
	public UsuarioService() {
		this.usuarioDAO = new UsuarioDAO();
	}
	
	public UsuarioService(UsuarioDAO usuarioDAO) {
		this.usuarioDAO = usuarioDAO;
	}
	
	/*
	 * Cadastrar usuário
	 */
	public Object add(Request request, Response response) {
	    try {
	        String nome = request.queryParams("nome");
	        String email = request.queryParams("login");
	        String senha = request.queryParams("senha");
	        double altura = Double.parseDouble(request.queryParams("altura"));
	        double peso = Double.parseDouble(request.queryParams("peso"));
	        String dataNascimento = request.queryParams("dataNascimento");
	        // Validações
	        if (nome == null || nome.isEmpty() || nome.length() > 50 || !nome.matches("^[A-Za-z ]+$")) {
    		    response.status(400);
    		    return "Nome deve ter até 50 caracteres e conter apenas letras e espaços.";
		}

	        String emailRegex = "^[A-Za-z0-9+_.-]+@(.+)$";
		if (email == null || email.isEmpty() || !email.matches(emailRegex)) {
    		    response.status(400);
    		    return "Email inválido.";
		}

	        if (senha == null || senha.isEmpty()) {
	            response.status(400);
	            return "Senha não pode ser vazia.";
	        }

	        Usuario usuario = new Usuario(nome, email, senha, altura, peso, converterStringParaDate(dataNascimento));
			usuario.setFotoPerfil("https://i.ibb.co/kK77dWF/user.png");
	        int idGerado = usuarioDAO.insert(usuario); // Insere o usuário e obtém o ID gerado

			// O insert retorna -1 se houver algum erro ao inserir o usuário
	        if (idGerado != -1) {
	            response.status(201); // Status HTTP 201 Created
	            response.redirect("/pages/Login.html");
	            return null;
	        } else {
	            response.status(500); // 500 Internal Server Error
	            return "Erro ao cadastrar o usuário.";
	        }
	    } catch (NumberFormatException e) {
	        response.status(400); // 400 Bad Request
	        return "Código deve ser um número.";
	    } catch (Exception e) {
	        response.status(500); // 500 Internal Server Error
	        return "Erro ao cadastrar o usuário: " + e.getMessage();
	    }
	}
	/*
	 * Efetuar login
	 */
	public Object verificarLogin(Request request, Response response) {
		try {
			String email = request.queryParams("login");
			String senhaFornecida = request.queryParams("senha");
			
			//System.out.println("Tentando fazer login com email: " + email);
			//System.out.println("Senha: " + senhaFornecida);
			
			// Verifica se os parâmetros foram fornecidos
	        if (email == null || email.isEmpty() || senhaFornecida == null || senhaFornecida.isEmpty()) {
	            response.status(400); // Bad Request - parâmetros faltando
	            return criarRespostaJson("Parâmetros de login ou senha faltando.");
	        }
			
			Usuario usuario = usuarioDAO.getByEmail(email);
			if (usuario != null) {
				if (usuario.verificarSenha(senhaFornecida)) {
					response.status(200); // OK
					//System.out.println("Login efetuado com sucesso");
					return criarRespostaJsonUsuario("Login bem-sucedido", usuario);
				}
				else {
					response.status(401); // Unauthorized
					return criarRespostaJson("Senha incorreta");
				}
			}
			else {
				response.status(404); // Not Found
				return criarRespostaJson("Usuário incorreto");
			}
		} catch (Exception e) {
			response.status(500);
			return criarRespostaJson("Erro ao efetuar login: " + e.getMessage());
		}
	}

	public Object update(Request request, Response response) {
		try {
			int id = Integer.parseInt(request.queryParams("id"));
			String nome = request.queryParams("nome");
			double altura = Double.parseDouble(request.queryParams("altura"));
			double peso = Double.parseDouble(request.queryParams("peso"));
			String dataNascimento = request.queryParams("dataNascimento");
			String foto_perfil = request.queryParams("foto_perfil");

			// Validações
			if (nome == null || nome.isEmpty() || nome.length() > 50 || !nome.matches("^[A-Za-z ]+$")) {
				response.status(400);
				return criarRespostaJson("Nome deve ter até 50 caracteres e conter apenas letras e espaços");
			}

			if (altura <= 0) {
				response.status(400);
				return criarRespostaJson("Altura deve ser um número positivo");
			}
			if (altura >= 3) {
				response.status(400);
				return criarRespostaJson("Altura máxima excedida");
			}

			if (peso <= 0) {
				response.status(400);
				return criarRespostaJson("Peso deve ser um número positivo");
			}
			if (peso >= 200) {
				response.status(400);
				return criarRespostaJson("Peso máximo excedido");
			}
			
	        if (!isValidDate(dataNascimento)) {
	            response.status(400);
	            return criarRespostaJson("Data de nascimento inválida.");
	        }
	        
			Usuario usuario = usuarioDAO.get(id);
			usuario.setNome(nome);
			usuario.setAltura(altura);
			usuario.setPeso(peso);
			usuario.setIdade(converterStringParaDate(dataNascimento));
			usuario.setFotoPerfil(foto_perfil);
			boolean sucesso = usuarioDAO.update(usuario);

			if (sucesso) {
				response.status(200);
				return criarRespostaJsonUsuario("Usuário atualizado com sucesso", usuario);
			} else {
				response.status(500);
				return criarRespostaJson("Erro ao atualizar o usuário");
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return criarRespostaJson("ID deve ser um número");
		} catch (Exception e) {
			response.status(500);
			return criarRespostaJson("Erro ao atualizar o usuário: " + e.getMessage());
		}
	}

	public Object remove(Request request, Response response) {
		try {
			int id = Integer.parseInt(request.params(":id"));

			Usuario usuario = usuarioDAO.get(id);

			if (usuario != null) {
				boolean status = usuarioDAO.remove(id);
				if (status) {
					response.status(204); // No Content
					return "Usuário removido com sucesso.";
				}
				else {
					response.status(500);
					return "Não foi possível remover o usuário.";
				}
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o usuário.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao deletar usuário: " + e.getMessage();
		}
	}

	public Object get(Request request, Response response) {
		try {
			int id = Integer.parseInt(request.params(":id"));

			Usuario usuario = usuarioDAO.get(id);

			if (usuario != null) {
				response.status(200); // OK
				return new Gson().toJson(usuario);
			}
			else {
				response.status(500);
				return "Não foi possível encontrar o usuário.";
			}
		} catch (NumberFormatException e) {
			response.status(400);
			return "ID deve ser um número";
		} catch (Exception e) {
			response.status(500);
			return "Erro ao buscar usuário: " + e.getMessage();
		}
	}

	public Object listar(Request request, Response response) {
		try {
        	List<Usuario> usuarios = usuarioDAO.listar();
			
        	if (usuarios != null && !usuarios.isEmpty()) {
        	    response.status(200); // OK
        	    return usuarios;
        	} else {
        	    response.status(404); // Não encontrado
        	    return "Nenhum usuário encontrado.";
        	}
    	} catch (Exception e) {
    	    response.status(500);
    	    return "Erro ao listar usuários: " + e.getMessage();
    	}
	}

	/*
	 * Método pra dar uma resposta em JSON pra cada caso
	*/
	private String criarRespostaJson(String mensagem) {
        JsonObject json = new JsonObject();
        json.addProperty("mensagem", mensagem);
        return json.toString();
    }

	/*
	 * Método pra quando o login for bem-sucedido
	 */
	private String criarRespostaJsonUsuario(String mensagem, Usuario usuario) {
        JsonObject json = new JsonObject();
        json.addProperty("mensagem", mensagem);
        json.addProperty("id", usuario.getId());
        json.addProperty("nome", usuario.getNome());
        json.addProperty("email", usuario.getEmail());
		json.addProperty("altura", usuario.getAltura());
		json.addProperty("peso", usuario.getPeso());
		json.addProperty("dataNascimento", (usuario.getDataNascimento()).toString());
		json.addProperty("foto_perfil", usuario.getFotoPerfil());
        return json.toString();
    }
	private boolean isValidDate(String dateStr) {
	    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
	    try {
	        LocalDate date = LocalDate.parse(dateStr, formatter);
	        // Verifica se a data não é anterior a 1900
	        if (date.getYear() < 1900) {
	            return false; // Data inválida
	        }
	        return true; // Data válida
	    } catch (DateTimeParseException e) {
	        return false; // Data inválida
	    }
	}
	private Date converterStringParaDate(String dateStr) {
	    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
	    try {
	        LocalDate localDate = LocalDate.parse(dateStr, formatter);
	        return java.sql.Date.valueOf(localDate); // Converte para java.sql.Date
	    } catch (DateTimeParseException e) {
	        return null; // Retorna nulo se a conversão falhar
	    }
	}
}