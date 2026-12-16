revoke all privileges on table public.coin_wallets, public.coin_transactions from public, anon, authenticated;
grant select on table public.coin_wallets, public.coin_transactions to authenticated;
revoke all privileges on sequence public.coin_transactions_id_seq from public, anon, authenticated;
