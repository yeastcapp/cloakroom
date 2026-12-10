/* Which edition of Cloakroom this is.
   'full' handles plain text, pasted tables and CSV files.
   'text' is the text-only edition: free text in and out, no tables, no CSV, no files.
   The text-only build (npm run build:text) copies this folder and switches this line to 'text'. */
const EDITION='full';
