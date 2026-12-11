# NEXO Faturamento Inteligente

Interface web do NEXO para o servidor Flask. Os templates públicos, de acesso, do cliente e da administração estão em `templates/`. Os estilos, scripts, imagens e o vídeo utilizados pela interface estão em `static/`.

## Rodar com o Flask

1. Use uma cópia local da aplicação completa do NEXO, na revisão compatível com os arquivos deste repositório.
2. A partir deste repositório, sobreponha a interface à cópia local da aplicação. O exemplo mantém os caminhos que o Flask usa e preserva os demais arquivos da aplicação.

   ```sh
   NEXO_APP_DIR="/caminho/para/a/copia-da-aplicacao"
   cp -R templates/. "$NEXO_APP_DIR/templates/"
   cp -R static/. "$NEXO_APP_DIR/static/"
   ```

3. No diretório da aplicação completa, siga as instruções do README do backend para configurar o banco de desenvolvimento, instalar as dependências e iniciar o Flask. Acesse a página inicial em `/` e o acesso unificado em `/auth/login`. Use contas locais de cada perfil para abrir o portal do cliente e o administrativo.
4. Em **Configurações → Aparência**, escolha **Claro**, **Escuro** ou **Sistema**. A preferência fica no navegador.

Templates de e-mail, código Python e dados usados em desenvolvimento pertencem à aplicação completa.

## Origem dos arquivos de interface

Os templates e assets foram importados da aplicação NEXO fornecida. O arquivo `LICENSE` da aplicação de origem contém o seguinte aviso.

> Copyright (c) 2026 NEXO. Todos os direitos reservados.
>
> Este software é de propriedade exclusiva da NEXO. É estritamente proibida a cópia, distribuição, modificação, engenharia reversa, sublicenciamento ou uso comercial deste código, no todo ou em parte, sem a autorização prévia e expressa por escrito dos autores.
