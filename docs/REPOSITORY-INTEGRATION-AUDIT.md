# Auditoria de padrões reutilizáveis — Estuda+

Data da auditoria: 2026-12-13. Escopo: seis repositórios devolvidos pela ligação GitHub disponível nesta sessão. A listagem não expôs o repositório Aurora.

## Repositórios consultados

| Repositório | Evidência observada | Decisão para Estuda+ |
|---|---|---|
| `EARTH-TREND` | Workspace responsivo, quadro local de investigações (CRUD), estado persistente, notificações, preferências e regras explícitas para não apresentar resultados científicos inexistentes. | Reutilizar padrões de estado local, feedback e navegação acessível; não importar React/Vite nem funções de análise ambiental. |
| `EARTHT` | Snapshot inicial do mesmo produto EarthTrend, com estrutura de páginas semelhante e menos evolução funcional visível que `EARTH-TREND`. | Não duplicar código; usar `EARTH-TREND` como referência mais avançada. |
| `Ws-acess-rios` | Catálogo JSON separado da interface, leitura com `fetch`, estado de indisponibilidade, escape de conteúdo antes de renderizar HTML e chave de carrinho por visitante. | Guardar como padrão para uma futura Biblioteca dinâmica. Não copiar carrinho, checkout, contactos ou lógica comercial. |
| `Projecto-clear-layer-` | Preferências locais em IndexedDB, falha graciosa quando a API não existe, controlo para limpar estado e respeito por movimento reduzido. | Preservar o princípio de degradação segura e movimento reduzido; IndexedDB fica reservado para quando o Estuda+ precisar de armazenar dados maiores. Não importar React, servidor ou componentes. |
| `75-Idiomas` | HTML/CSS/JavaScript puro, dados JSON separados, validação de estrutura, estados de revisão, pesquisa sem acentos, navegação responsiva e explicação clara dos limites do armazenamento local. | Reutilizar pesquisa normalizada e disciplina de dados; manter explícito que publicações e tarefas locais não são sincronizadas nem são contas reais. |
| `Estuda-` | Feed demonstrativo, plano de estudo CRUD, temporizador, exportação JSON, navegação lateral móvel e barra inferior. | Preservar funcionalidades existentes e melhorar robustez do armazenamento e acessibilidade. |

## Alterações aplicadas nesta integração

1. Criadas funções comuns para ler, escrever e remover dados locais com tratamento de armazenamento indisponível ou JSON inválido.
2. Mantidas as chaves existentes para preservar publicações, sessões e tarefas já guardadas no navegador.
3. Normalizada a pesquisa para ignorar diferenças entre letras acentuadas e não acentuadas.
4. Reforçada a navegação lateral móvel: estado `aria-hidden`, foco contido, recuperação do foco ao fechar e fecho previsível.
5. O plano de estudo passou a usar o mesmo mecanismo de escrita segura do restante estado local.
6. Atualizada a referência de cache do JavaScript no HTML.

## Limites e exclusões

- Nenhum framework foi introduzido; o Estuda+ continua em HTML, CSS e JavaScript puro.
- Não foram copiadas credenciais, endpoints privados, contactos, dados de clientes ou funcionalidades comerciais.
- Não foi adicionada autenticação simulada, sincronização falsa, IA fictícia ou conteúdo académico sem fonte.
- IndexedDB, catálogos remotos e sincronização multiutilizador exigem desenho próprio e validação antes de integração.
- Aurora não constava da lista de repositórios acessíveis; a sua análise continua pendente de acesso.
- A auditoria de código não equivale a teste completo em dispositivos nem confirma a publicação do GitHub Pages.

## Verificação pendente

Validar a sintaxe JavaScript, testar navegação e armazenamento em desktop/iOS, e confirmar que o GitHub Pages está a servir a versão atualizada.
