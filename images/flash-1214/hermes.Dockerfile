ARG TASK_IMAGE
FROM aob-base:s2 AS harness
FROM ${TASK_IMAGE}
COPY --from=harness /opt/aob/runner-entrypoint.sh /opt/aob/runner-entrypoint.sh
COPY --from=harness /usr/local/bin/apply_patch /usr/local/bin/apply_patch
ENV PYTHONPATH=/work/workspace
RUN python3 -m pip install --target /opt/uv uv==0.13.15 && cp /opt/uv/bin/uv /usr/local/bin/uv
RUN curl -fsSL https://codeload.github.com/NousResearch/hermes-agent/tar.gz/refs/tags/v1.0.4 -o /tmp/h.tgz && echo "58ea134a2a8805555c71f23abbcd95693c4d84e007138a14f2894c5c24d64b5a  /tmp/h.tgz" | sha256sum -c - && mkdir /opt/h && tar xzf /tmp/h.tgz -C /opt/h --strip-components=1 && cd /opt/h && UV_PYTHON_INSTALL_DIR=/opt/python /usr/local/bin/uv sync --frozen --no-dev --python 3.14
ENV PATH="/opt/h/.venv/bin:${PATH}"
RUN hermes --version
RUN cd /opt/h && python scripts/write_install_stamp.py --output /opt/h/install-stamp.json --distribution docker --update-mechanism external --base-version 1.0.4 --distance 0 --commit 3158e0779add50282a6fa69e16e4eb2a26a9a623 && hermes --version
