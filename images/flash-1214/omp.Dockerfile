ARG TASK_IMAGE
FROM aob-base:s2 AS harness
FROM ${TASK_IMAGE}
COPY --from=harness /opt/aob/runner-entrypoint.sh /opt/aob/runner-entrypoint.sh
COPY --from=harness /usr/local/bin/apply_patch /usr/local/bin/apply_patch
ENV PYTHONPATH=/work/workspace
RUN npm install -g @oh-my-pi/pi-coding-agent@19.6.1 bun@1.4.4
ENV PATH="/usr/bin:${PATH}"
RUN omp --version
