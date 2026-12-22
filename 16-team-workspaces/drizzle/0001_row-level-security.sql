-- A second safety net. If a query forgets to name the workspace,
-- PostgreSQL still shows only the rows of the current one.
-- "inWorkspace" in src/db/client.ts switches to this role and says which workspace is current.

-- Roles belong to the whole server, so another database may have created it already.
DO $$ BEGIN
  CREATE ROLE workspace_data NOLOGIN;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
--> statement-breakpoint
GRANT workspace_data TO CURRENT_USER;
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON projects, tasks TO workspace_data;
--> statement-breakpoint
GRANT SELECT (id, name) ON users TO workspace_data;
--> statement-breakpoint
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY one_workspace ON projects TO workspace_data
  USING (workspace_id = current_setting('app.workspace_id')::uuid);
--> statement-breakpoint
CREATE POLICY one_workspace ON tasks TO workspace_data
  USING (workspace_id = current_setting('app.workspace_id')::uuid);
