insert into public.supported_languages(language_code,native_name,direction,is_active)
values ('de','Deutsch','ltr',true)
on conflict(language_code) do update set native_name=excluded.native_name,direction=excluded.direction,is_active=true;

insert into public.country_languages(country_code,language_code,is_default,is_enabled) values
 ('IR','fa',true,true),('IR','tr',false,true),('IR','en',false,true),
 ('TR','tr',true,true),('TR','en',false,true),('TR','fa',false,true),
 ('GB','en',true,true),('GB','de',false,true),
 ('DE','de',true,true),('DE','en',false,true)
on conflict(country_code,language_code) do update
set is_default=excluded.is_default,is_enabled=excluded.is_enabled;

insert into public.knowledge_categories(country_code,category_key,sort_order,is_active)
values
 ('IR','iran_civilization',5,true),
 ('IR','iran_architecture',6,true),
 ('IR','iran_literature',7,true),
 ('IR','iran_nature',8,true),
 ('IR','iran_science',9,true),
 (null,'world_history',4,true),
 (null,'world_geography',5,true)
on conflict do nothing;
