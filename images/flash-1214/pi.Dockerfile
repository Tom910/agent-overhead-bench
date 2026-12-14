ARG TASK_IMAGE
FROM aob-base:s2 AS harness
FROM ${TASK_IMAGE}
COPY --from=harness /opt/aob/runner-entrypoint.sh /opt/aob/runner-entrypoint.sh
COPY --from=harness /usr/local/bin/apply_patch /usr/local/bin/apply_patch
ENV PYTHONPATH=/work/workspace
RUN npm install -g @earendil-works/pi-coding-agent@1.10.0
RUN pi --version
