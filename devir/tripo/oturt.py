# Blender ekransız: Tripo ev modelini prosedürel evin AABB'sine oturtur (oyun yerel ekseni: taban ortası y=0 civarı, cephe +z).
# Kullanım: blender -b -P oturt.py -- <girdi.glb> <cikti.glb> <yaw_derece> <px> <py> <pz> <sx> <sy> <sz>
#   p/s: hedef AABB (oyun koordinatı; konum = en küçük köşe, boyut). yaw: Blender z ekseni çevresinde dönüş (oturtmadan önce).
# Oyun (x, y, z) = Blender (x, -z, y)  [glTF y yukarı → Blender z; glTF z → Blender -y]
import bpy, sys, math
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index("--") + 1:]
src, dst = a[0], a[1]
yaw = math.radians(float(a[2]))
P = [float(x) for x in a[3:6]]
S = [float(x) for x in a[6:9]]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
bpy.ops.object.select_all(action="DESELECT")
for o in objs:
    o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
if len(objs) > 1:
    bpy.ops.object.join()
ob = bpy.context.view_layer.objects.active
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
ob.data.transform(Matrix.Rotation(yaw, 4, "Z"))
def kutu():
    vs = [v.co for v in ob.data.vertices]
    return (Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs))),
            Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs))))
mn, mx = kutu()
boy = mx - mn
# oyun x ↔ Blender x, oyun y ↔ Blender z, oyun z ↔ Blender -y
kx, ky, kz = S[0] / boy.x, S[1] / boy.z, S[2] / boy.y
print("OTURT oran_x=%.3f oran_y=%.3f oran_z=%.3f" % (kx / ky, 1.0, kz / ky))
ob.data.transform(Matrix.Translation(-mn))
ob.data.transform(Matrix.Diagonal((kx, kz, ky, 1.0)))
# hedef en küçük köşe: oyun (Px, Py, Pz) → Blender x=Px, z=Py, y = -(Pz + Sz)  (Blender y en küçüğü oyun z en büyüğü)
ob.data.transform(Matrix.Translation(Vector((P[0], -(P[2] + S[2]), P[1]))))
ob.data.update()
mn, mx = kutu()
print("OTURT kutu_oyun min=(%.2f, %.2f, %.2f) max=(%.2f, %.2f, %.2f)" % (mn.x, mn.z, -mx.y, mx.x, mx.z, -mn.y))
bpy.ops.object.select_all(action="DESELECT")
ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=dst, export_format="GLB", use_selection=True, export_apply=True)
print("OTURT BITTI", dst)
