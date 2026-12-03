import sqlite3
p='/root/.hermes/kanban/boards/logo-inner-pages/kanban.db'
con=sqlite3.connect('file:'+p+'?mode=ro', uri=True)
print('integrity:', con.execute('PRAGMA integrity_check').fetchone())
print('tables:', con.execute("select name from sqlite_master where type='table' order by name").fetchall())
for t in ['tasks','events','runs','comments']:
    try:
        cols=con.execute(f'pragma table_info({t})').fetchall()
        print(t, cols)
        if t=='tasks':
            print('task:',con.execute("select * from tasks where id='t_642f7939'").fetchall())
    except Exception as e: print(t,repr(e))
