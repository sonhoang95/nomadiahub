-- CreateTable
CREATE TABLE "design_projects" (
    "id" TEXT NOT NULL,
    "user_id" TEXT,
    "name" TEXT NOT NULL,
    "property_address" TEXT,
    "linked_analysis_id" TEXT,
    "target_persona" TEXT NOT NULL,
    "budget" TEXT NOT NULL,
    "metal_finish" TEXT NOT NULL DEFAULT 'brushed_nickel',
    "status" TEXT NOT NULL DEFAULT 'draft',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "design_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "design_rooms" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "room_type" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "width_ft" DOUBLE PRECISION,
    "length_ft" DOUBLE PRECISION,
    "height_ft" DOUBLE PRECISION,
    "sqft" DOUBLE PRECISION,
    "original_photos" JSONB NOT NULL DEFAULT '[]',
    "photo_analysis" JSONB,
    "rendered_images" JSONB,
    "selected_render" INTEGER,
    "style_notes" TEXT,
    "generation_status" TEXT NOT NULL DEFAULT 'pending',
    "generation_error" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "design_rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_products" (
    "id" TEXT NOT NULL,
    "room_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT,
    "image_url" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "retailer" TEXT NOT NULL,
    "product_url" TEXT NOT NULL,
    "sku" TEXT,
    "ai_confidence" DOUBLE PRECISION,
    "coordinates" JSONB,
    "match_reason" TEXT,
    "alternatives" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "room_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "shopping_cart_items" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "product_id" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "shopping_cart_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "finish_schedules" (
    "id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    "paint_specs" JSONB NOT NULL DEFAULT '[]',
    "flooring_specs" JSONB NOT NULL DEFAULT '[]',
    "fixture_specs" JSONB NOT NULL DEFAULT '[]',
    "metal_finish" TEXT NOT NULL,
    "style_guide" TEXT,
    "generated_pdf_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "finish_schedules_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "design_projects_user_id_idx" ON "design_projects"("user_id");

-- CreateIndex
CREATE INDEX "design_projects_linked_analysis_id_idx" ON "design_projects"("linked_analysis_id");

-- CreateIndex
CREATE INDEX "design_rooms_project_id_idx" ON "design_rooms"("project_id");

-- CreateIndex
CREATE INDEX "room_products_room_id_idx" ON "room_products"("room_id");

-- CreateIndex
CREATE INDEX "room_products_retailer_idx" ON "room_products"("retailer");

-- CreateIndex
CREATE INDEX "shopping_cart_items_project_id_idx" ON "shopping_cart_items"("project_id");

-- CreateIndex
CREATE UNIQUE INDEX "shopping_cart_items_project_id_product_id_key" ON "shopping_cart_items"("project_id", "product_id");

-- CreateIndex
CREATE UNIQUE INDEX "finish_schedules_project_id_key" ON "finish_schedules"("project_id");

-- AddForeignKey
ALTER TABLE "design_projects" ADD CONSTRAINT "design_projects_linked_analysis_id_fkey" FOREIGN KEY ("linked_analysis_id") REFERENCES "analyses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "design_rooms" ADD CONSTRAINT "design_rooms_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "design_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "room_products" ADD CONSTRAINT "room_products_room_id_fkey" FOREIGN KEY ("room_id") REFERENCES "design_rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shopping_cart_items" ADD CONSTRAINT "shopping_cart_items_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "design_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "shopping_cart_items" ADD CONSTRAINT "shopping_cart_items_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "room_products"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finish_schedules" ADD CONSTRAINT "finish_schedules_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "design_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
