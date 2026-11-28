# Executar a cópia local

Esta cópia reúne 36 atividades de Álgebra Linear e Cálculo, com as atualizações descritas no [README](README.md).

Com PHP 8 ou superior e PDO SQLite disponíveis, execute na raiz:

```sh
php -S 127.0.0.1:8080 -t . tools/router.php
```

Abra http://127.0.0.1:8080/. O contador usa dados próprios desta instalação e pode receber o diretório de armazenamento pela variável AULA_ANALYTICS_DATA_DIR. Mantenha esse diretório fora da pasta pública. Nenhum histórico de visitantes acompanha os arquivos.

As bibliotecas principais estão incluídas. Vídeos e geolocalização aproximada dependem da internet. O assistente experimental de IA está desativado e não é necessário para executar as atividades.

Esta cópia do código não configura nem modifica automaticamente a hospedagem da UFRN.
