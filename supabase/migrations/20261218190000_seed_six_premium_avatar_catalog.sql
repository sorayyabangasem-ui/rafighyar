insert into public.avatar_catalog
 (avatar_key,display_name,emoji,style,price,min_score,is_active,sort_order)
values
 ('royal_eagle','عقاب سلطنتی','🦅','masculine',700,250,true,12),
 ('shadow_dragon','اژدهای سایه','🐉','fantasy',900,350,true,13),
 ('golden_lion','شیر طلایی','🦁','masculine',1200,500,true,14),
 ('moon_princess','شاهزاده ماه','🌙','feminine',1500,600,true,15),
 ('arcane_mage','جادوگر افسانه‌ای','🧙','fantasy',1800,750,true,16),
 ('celestial_wings','فرشته آسمانی','🪽','feminine',2200,900,true,17)
on conflict (avatar_key) do update set display_name=excluded.display_name,emoji=excluded.emoji,style=excluded.style,price=excluded.price,min_score=excluded.min_score,is_active=true,sort_order=excluded.sort_order;