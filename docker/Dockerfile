# Jupyter + JDK 21 + noyau Java (JJava) : les notebooks du dépôt s'exécutent sans rien installer d'autre que Docker.
#   - eclipse-temurin:21-jdk : le même JDK que le cours (javac, java, jshell) ;
#   - JupyterLab dans un environnement Python à part (/opt/jupyter) ;
#   - JJava (https://github.com/dflib/jjava), la suite maintenue d'IJava : une cellule = du Java exécuté par JShell ;
#   - sqlite3 : pour regarder la base des notebooks depuis le terminal de Jupyter.
FROM eclipse-temurin:21-jdk-noble

RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 python3-venv curl unzip sqlite3 \
 && rm -rf /var/lib/apt/lists/*

RUN python3 -m venv /opt/jupyter \
 && /opt/jupyter/bin/pip install --no-cache-dir "jupyterlab==4.*" nbconvert nbclient
ENV PATH=/opt/jupyter/bin:$PATH

ARG JJAVA=1.0-a8
RUN curl -fsSL -o /tmp/jjava.zip https://github.com/dflib/jjava/releases/download/${JJAVA}/jjava-${JJAVA}-kernelspec.zip \
 && mkdir /tmp/jjava && unzip -q /tmp/jjava.zip -d /tmp/jjava \
 && jupyter kernelspec install /tmp/jjava --name=java --sys-prefix \
 && rm -rf /tmp/jjava /tmp/jjava.zip

# Pas de fenêtre « recevoir les nouvelles de Jupyter » (elle interroge Internet au démarrage).
RUN jupyter labextension disable "@jupyterlab/apputils-extension:announcements"

WORKDIR /depot
EXPOSE 8888
CMD ["jupyter", "lab", "--ip=0.0.0.0", "--port=8888", "--no-browser", "--allow-root", \
     "--ServerApp.token=", "--ServerApp.password=", "--ServerApp.root_dir=/depot"]
